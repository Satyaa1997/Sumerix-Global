const Navbar = () => {
  return (
    <header>
      <nav className="navbar">
        <div className="logo">MainCrafts</div>

        <ul>
          <li>
            <a href="#">Home</a>
          </li>

          <li>
            <a href="#">Features</a>
          </li>

          <li className="dropdown">
            <a href="#">Services ▾</a>

            <div className="dropdown-menu">
              <a href="#">Web Development</a>
              <a href="#">App Development</a>
              <a href="#">UI/UX Design</a>
            </div>
          </li>

          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
