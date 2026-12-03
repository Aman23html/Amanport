// Renders inline **bold** segments cleanly without showing raw "**"
function renderBoldText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

// Formats AI chat responses into clean headings, bullet lists, and paragraphs
function FormattedAnswer({ text }) {
  const lines = (text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const elements = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${keyPrefix}`} className="space-y-1.5 pl-1">
          {listItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-blue-100">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-xl bg-blue-400" />
              <span>{renderBoldText(item)}</span>
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    const bulletMatch = line.match(/^([-*•]|\d+\.)\s+(.*)$/);
    const headingMatch = line.match(/^#{1,4}\s+(.*)$/);

    if (bulletMatch) {
      listItems.push(bulletMatch[2]);
    } else if (headingMatch) {
      flushList(index);
      elements.push(
        <h4 key={`h-${index}`} className="pt-1 text-sm font-semibold text-blue-300">
          {renderBoldText(headingMatch[1])}
        </h4>
      );
    } else {
      flushList(index);
      elements.push(
        <p key={`p-${index}`} className="text-sm leading-relaxed text-blue-100">
          {renderBoldText(line)}
        </p>
      );
    }
  });

  flushList("end");

  return <div className="space-y-2">{elements}</div>;
}

export default FormattedAnswer;
