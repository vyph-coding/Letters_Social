import { useState } from "react";
import { currentUser } from "../data/posts";

export function CatLogoSvg() {
  return (
    <svg
      className="brand-cat-svg"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M9 17L10 6L18 13Z" fill="#ffffff" />
      <path d="M22 13L30 6L31 17Z" fill="#ffffff" />
      <path d="M11 15L11.6 9.2L16.2 13.2Z" fill="#fda4af" />
      <path d="M23.8 13.2L28.4 9.2L29 15Z" fill="#fda4af" />
      <circle cx="20" cy="22" r="12" fill="#ffffff" />
      <circle cx="15.5" cy="21" r="2" fill="#1e293b" />
      <circle cx="24.5" cy="21" r="2" fill="#1e293b" />
      <circle cx="16.1" cy="20.3" r="0.7" fill="#ffffff" />
      <circle cx="25.1" cy="20.3" r="0.7" fill="#ffffff" />
      <ellipse cx="12" cy="24" rx="2.1" ry="1.2" fill="#fda4af" opacity="0.85" />
      <ellipse cx="28" cy="24" rx="2.1" ry="1.2" fill="#fda4af" opacity="0.85" />
      <polygon points="20,23.2 18.6,24.7 21.4,24.7" fill="#fb7185" />
      <path
        d="M17.3 26C18.3 27.1 19.4 26.9 20 25.8C20.6 26.9 21.7 27.1 22.7 26"
        stroke="#1e293b"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M6.5 22.5L10.5 23.2M6.5 25.5L10.5 25" stroke="#86efac" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M33.5 22.5L29.5 23.2M33.5 25.5L29.5 25" stroke="#86efac" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Header({
  search,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  notifications,
  onMarkAllRead,
  feedTab,
  onChangeFeedTab,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <div className="brand-logo" title="Letters Social Mini — Meo meo!">
            <CatLogoSvg />
          </div>
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass search-icon" />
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
          <button
            type="button"
            className={`nav-item ${feedTab === "all" ? "is-active" : ""}`}
            onClick={() => onChangeFeedTab("all")}
          >
            <i className="fa-solid fa-house" />
            <span>Trang chủ</span>
          </button>
          <button
            type="button"
            className={`nav-item ${feedTab === "saved" ? "is-active" : ""}`}
            onClick={() => onChangeFeedTab("saved")}
          >
            <i className="fa-regular fa-bookmark" />
            <span>Đã lưu</span>
          </button>

          <div className="notif-wrapper">
            <button
              type="button"
              className={`nav-item ${notifOpen ? "is-active" : ""}`}
              onClick={() => setNotifOpen((prev) => !prev)}
            >
              <i className="fa-regular fa-bell" />
              <span>Thông báo</span>
              {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
            </button>

            {notifOpen && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <strong>Thông báo</strong>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      className="text-link"
                      onClick={onMarkAllRead}
                    >
                      Đánh dấu đã đọc
                    </button>
                  )}
                </div>
                <div className="notif-list">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`notif-row ${item.read ? "" : "is-unread"}`}
                    >
                      <p>{item.text}</p>
                      <span>{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="topbar-right">
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleDarkMode}
            title={darkMode ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}
            aria-label="Đổi chế độ sáng tối"
          >
            <i className={darkMode ? "fa-regular fa-sun" : "fa-regular fa-moon"} />
          </button>

          <div className="topbar-user">
            <div className="avatar avatar-sm" style={{ backgroundColor: "#16a34a" }}>
              {currentUser.initials}
            </div>
            <span className="topbar-username">{currentUser.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
