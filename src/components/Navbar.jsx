const Navbar = ({ view, setView }) => {
  return (
    <nav>
      <div className="logo">
        Luma <span>Tarot</span>
      </div>

      <ul>
        <li>
          <button
            className={view === "home" ? "active" : ""}
            onClick={() => setView("home")}
          >
            Home
          </button>
        </li>

        <li>
          <button
            className={view === "library" ? "active" : ""}
            onClick={() => setView("library")}
          >
            Library
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
