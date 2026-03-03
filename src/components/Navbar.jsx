 function Navbar({ darkMode, setDarkMode }) {
  return(
    <nav>
      <h2 className="youu">Mithun Sai Kumar</h2>
      <div>
        <a href="#home">Home</a>
        <a href="#about ">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
}
export default Navbar;