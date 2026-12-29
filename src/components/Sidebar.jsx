const menuItems = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "students", icon: "♙", label: "Students" },
  { id: "attendance", icon: "✓", label: "Attendance" }
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <a
        className="brand"
        href="#dashboard"
        onClick={() => setActivePage("dashboard")}
      >
        <span className="brand-mark">S</span>

        <span>
          Student<span className="brand-accent">Space</span>
        </span>
      </a>

      <div className="menu-label">WORKSPACE</div>

      <nav className="side-nav" aria-label="Main navigation">

        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${
              activePage === item.id ? "active" : ""
            }`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}

      </nav>

      <div className="sidebar-bottom">
        <div className="profile-avatar">SS</div>

        <div>
          <strong>Admin Panel</strong>
          <small>Student Manager</small>
        </div>
      </div>

    </aside>
  );
}