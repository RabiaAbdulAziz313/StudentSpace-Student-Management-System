function Header() {
  return (
    <header className="header">
      <div className="logo">
        Student<span>Space</span>
      </div>

      <nav>
        <a href="#dashboard">Dashboard</a>
        <a href="#students">Students</a>
      </nav>
    </header>
  );
}

export default Header;