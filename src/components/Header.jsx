import { useState } from "react";
import { currentUser } from "../data/posts";

export function CatLogoSvg() {
  return (
    <img
      src="/images/cat-logo.png"
      alt="Logo mèo Letters Social"
      className="brand-cat-img"
    />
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
            <i
              className={
                darkMode
                  ? "fa-solid fa-sun sun-icon"
                  : "fa-solid fa-moon moon-icon"
              }
            />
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
