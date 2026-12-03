function Navbar({ currentPage, onNavigate }) {
  return (
    <header className="border-b border-blue-900/60 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 rounded-xl text-left transition hover:opacity-90"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            A
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Aman Kumar</h1>
            <p className="text-xs text-blue-300">Personal AI Portfolio</p>
          </div>
        </button>

        <nav className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              currentPage === "home"
                ? "bg-blue-600 text-white"
                : "bg-slate-900 text-blue-200 hover:bg-blue-950"
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => onNavigate("about")}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              currentPage === "about"
                ? "bg-blue-600 text-white"
                : "bg-slate-900 text-blue-200 hover:bg-blue-950"
            }`}
          >
            About Me
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
