function Header({ theme, toggleTheme }) {
  return (
    <div className="header">
      
      <img
        src="/assets/images/logo.svg"
        alt="Logo"
        className="logo"
      />

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? (
          <img
            src="/assets/images/icon-sun.svg"
            alt="Light Mode"
          />
        ) : (
          <img
            src="/assets/images/icon-moon.svg"
            alt="Dark Mode"
          />
        )}
      </button>
    </div>
  );
}

export default Header;
