import hashlib
import math
import os
import re
import time
import urllib.request
from dataclasses import dataclass
from pathlib import Path

ROOT_README_PATH = Path(__file__).resolve().parent.parent / "README.md"

# Configurable retrieval parameters
DEFAULT_TOP_K = int(os.getenv("RAG_TOP_K", "4"))
DEFAULT_SIMILARITY_THRESHOLD = float(os.getenv("RAG_SIMILARITY_THRESHOLD", "0.06"))
README_SYNC_URL = os.getenv("README_SYNC_URL", "").strip()
README_SYNC_TTL_SECONDS = int(os.getenv("README_SYNC_TTL_SECONDS", "300"))

STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "by", "can", "did", "do",
    "does", "for", "from", "has", "have", "he", "her", "his", "how", "i",
    "in", "is", "it", "its", "me", "my", "of", "on", "or", "our", "she",
    "that", "the", "their", "them", "they", "this", "to", "was", "we",
    "what", "when", "where", "which", "who", "will", "with", "you", "your",
}


@dataclass
class DocumentChunk:
    chunk_id: int
    section: str
    text: str
    embedding: dict[str, float]


def _normalize_text(text: str) -> str:
    text = re.sub(r"<!--[\s\S]*?-->", " ", text)
    text = re.sub(r"\r\n?", "\n", text)
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()


def _tokenize(text: str) -> list[str]:
    words = re.findall(r"[a-z0-9+#.]+", text.lower())
    filtered = [w.strip(".") for w in words if w.strip(".") and w not in STOPWORDS]
    # Include unigrams + bigrams for better phrase matching (e.g. "codepedia solutions", "finance tracker")
    tokens = list(filtered)
    for i in range(len(filtered) - 1):
        tokens.append(f"{filtered[i]}_{filtered[i + 1]}")
    return tokens


def chunk_markdown(markdown_text: str, max_chars: int = 750) -> list[tuple[str, str]]:
    """Split Markdown into meaningful chunks while preserving heading context."""
    cleaned = _normalize_text(markdown_text)
    if not cleaned:
        return []

    lines = cleaned.split("\n")
    h1 = ""
    h2 = ""
    h3 = ""
    current_lines: list[str] = []
    raw_sections: list[tuple[str, str]] = []

    def current_heading() -> str:
        parts = [p for p in (h1, h2, h3) if p]
        return " > ".join(parts) if parts else "Overview"

    def flush_section():
        body = "\n".join(current_lines).strip()
        if body and body != "---":
            raw_sections.append((current_heading(), body))
        current_lines.clear()

    for line in lines:
        stripped = line.strip()
        if stripped.startswith("# "):
            flush_section()
            h1 = stripped[2:].strip()
            h2 = ""
            h3 = ""
        elif stripped.startswith("## "):
            flush_section()
            h2 = stripped[3:].strip()
            h3 = ""
        elif stripped.startswith("### "):
            flush_section()
            h3 = stripped[4:].strip()
        elif stripped == "---":
            continue
        else:
            current_lines.append(stripped)

    flush_section()

    # Sub-chunk large sections on paragraph/bullet boundaries
    chunks: list[tuple[str, str]] = []
    for section, body in raw_sections:
        if len(body) <= max_chars:
            chunks.append((section, f"[{section}]\n{body}"))
            continue

        buffer = ""
        for para in body.split("\n"):
            if buffer and len(buffer) + len(para) + 1 > max_chars:
                chunks.append((section, f"[{section}]\n{buffer.strip()}"))
                buffer = para
            else:
                buffer = f"{buffer}\n{para}" if buffer else para
        if buffer.strip():
            chunks.append((section, f"[{section}]\n{buffer.strip()}"))

    return chunks


class ReadmeRAGIndex:
    """Lightweight in-memory TF-IDF RAG index with hash-based auto-sync."""

    def __init__(self, readme_path: Path = ROOT_README_PATH):
        self.readme_path = readme_path
        self.content_hash: str = ""
        self.chunks: list[DocumentChunk] = []
        self.idf: dict[str, float] = {}
        self._last_remote_check: float = 0.0

    def _read_source_text(self) -> str:
        # Optional production sync from GitHub raw URL if configured
        if README_SYNC_URL:
            now = time.time()
            if now - self._last_remote_check >= README_SYNC_TTL_SECONDS or not self.chunks:
                self._last_remote_check = now
                try:
                    with urllib.request.urlopen(README_SYNC_URL, timeout=5) as resp:
                        remote_text = resp.read().decode("utf-8", errors="ignore")
                    if remote_text.strip():
                        return remote_text
                except Exception:
                    pass

        if not self.readme_path.exists():
            return ""
        return self.readme_path.read_text(encoding="utf-8", errors="ignore")

    def _build_vector(self, tokens: list[str]) -> dict[str, float]:
        if not tokens:
            return {}
        tf: dict[str, float] = {}
        for tok in tokens:
            tf[tok] = tf.get(tok, 0.0) + 1.0
        total = len(tokens)
        vec: dict[str, float] = {}
        for tok, count in tf.items():
            idf_val = self.idf.get(tok, 0.0)
            if idf_val > 0:
                vec[tok] = (count / total) * idf_val
        norm = math.sqrt(sum(v * v for v in vec.values()))
        if norm > 0:
            for tok in vec:
                vec[tok] /= norm
        return vec

    def ensure_synced(self, force: bool = False) -> bool:
        """Check README.md hash and rebuild chunks/embeddings only if changed."""
        raw_text = self._read_source_text()
        if not raw_text.strip():
            self.content_hash = ""
            self.chunks = []
            self.idf = {}
            return False

        new_hash = hashlib.sha256(raw_text.encode("utf-8")).hexdigest()
        if not force and new_hash == self.content_hash:
            return False

        raw_chunks = chunk_markdown(raw_text)
        tokenized_docs = [_tokenize(text) for _, text in raw_chunks]
        num_docs = len(tokenized_docs)

        # Compute smoothed IDF
        doc_freq: dict[str, int] = {}
        for tokens in tokenized_docs:
            for tok in set(tokens):
                doc_freq[tok] = doc_freq.get(tok, 0) + 1

        self.idf = {
            tok: math.log((1 + num_docs) / (1 + df)) + 1.0
            for tok, df in doc_freq.items()
        }

        self.chunks = []
        for idx, ((section, text), tokens) in enumerate(zip(raw_chunks, tokenized_docs)):
            embedding = self._build_vector(tokens)
            self.chunks.append(
                DocumentChunk(
                    chunk_id=idx,
                    section=section,
                    text=text,
                    embedding=embedding,
                )
            )

        self.content_hash = new_hash
        return True

    def retrieve(
        self,
        query: str,
        top_k: int = DEFAULT_TOP_K,
        threshold: float = DEFAULT_SIMILARITY_THRESHOLD,
    ) -> list[tuple[DocumentChunk, float]]:
        """Sync if README changed, embed query, and return top-k matching chunks."""
        self.ensure_synced()
        if not self.chunks:
            return []

        query_vec = self._build_vector(_tokenize(query))
        if not query_vec:
            return []

        scored: list[tuple[DocumentChunk, float]] = []
        for chunk in self.chunks:
            score = sum(
                val * chunk.embedding.get(tok, 0.0)
                for tok, val in query_vec.items()
            )
            if score >= threshold:
                scored.append((chunk, score))

        scored.sort(key=lambda item: item[1], reverse=True)
        return scored[:top_k]


rag_index = ReadmeRAGIndex()
