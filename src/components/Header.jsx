import { currentUser } from "../data/posts";

function CatLogoSvg() {
  return (
    <svg
      className="brand-cat-svg"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ears */}
      <path d="M9 17L10 6L18 13Z" fill="#ffffff" />
      <path d="M22 13L30 6L31 17Z" fill="#ffffff" />
      <path d="M11 15L11.6 9.2L16.2 13.2Z" fill="#fda4af" />
      <path d="M23.8 13.2L28.4 9.2L29 15Z" fill="#fda4af" />
      {/* Face */}
      <circle cx="20" cy="22" r="12" fill="#ffffff" />
      {/* Eyes */}
      <circle cx="15.5" cy="21" r="2" fill="#1e293b" />
      <circle cx="24.5" cy="21" r="2" fill="#1e293b" />
      <circle cx="16.1" cy="20.3" r="0.7" fill="#ffffff" />
      <circle cx="25.1" cy="20.3" r="0.7" fill="#ffffff" />
      {/* Blush */}
      <ellipse cx="12" cy="24" rx="2.1" ry="1.2" fill="#fda4af" opacity="0.85" />
      <ellipse cx="28" cy="24" rx="2.1" ry="1.2" fill="#fda4af" opacity="0.85" />
      {/* Nose & :3 mouth */}
      <polygon points="20,23.2 18.6,24.7 21.4,24.7" fill="#fb7185" />
      <path
        d="M17.3 26C18.3 27.1 19.4 26.9 20 25.8C20.6 26.9 21.7 27.1 22.7 26"
        stroke="#1e293b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Whiskers */}
      <path d="M6.5 22.5L10.5 23.2M6.5 25.5L10.5 25" stroke="#93c5fd" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M33.5 22.5L29.5 23.2M33.5 25.5L29.5 25" stroke="#93c5fd" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Header({ search, onSearchChange }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <div className="brand-logo" title="Letters Social Mini — Meo meo!">
            <CatLogoSvg />
          </div>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm kiếm bài viết..."
              aria-label="Tìm kiếm bài viết"
            />
          </div>
        </div>

        <nav className="topbar-nav" aria-label="Điều hướng chính">
          <a href="#feed" className="nav-item is-active">
            <span>Trang chủ</span>
          </a>
          <a href="#feed" className="nav-item">
            <span>Kết nối</span>
          </a>
          <a href="#feed" className="nav-item">
            <span>Tin nhắn</span>
          </a>
          <a href="#feed" className="nav-item">
            <span>Thông báo</span>
            <span className="notif-badge">2</span>
          </a>
          <a href="#feed" className="nav-item">
            <span>Công cụ</span>
          </a>
        </nav>

        <div className="topbar-user">
          <div className="avatar avatar-sm" style={{ backgroundColor: "#2563eb" }}>
            {currentUser.initials}
          </div>
          <span className="topbar-username">{currentUser.name}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
