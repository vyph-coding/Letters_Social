import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import CatParade from "./components/CatParade";
import {
  currentUser,
  initialPosts,
  myPages,
  myProjects,
  popularPages,
  suggestions,
} from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [newContent, setNewContent] = useState("");
  const [connectedIds, setConnectedIds] = useState([]);

  console.log("Render App");

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  }

  function handleCreatePost(e) {
    e.preventDefault();
    const trimmed = newContent.trim();
    if (!trimmed) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");

    const created = {
      id: Date.now(),
      author: currentUser.name,
      initials: currentUser.initials,
      avatarColor: "#2563eb",
      time: `${hh}:${mm}`,
      content: trimmed,
      hashtag: "#letterssocial",
      likes: 0,
      comments: 0,
    };

    setPosts((prev) => [created, ...prev]);
    setNewContent("");
  }

  function toggleConnect(id) {
    setConnectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const visiblePosts = posts
    .filter((post) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        post.author.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        (post.hashtag && post.hashtag.toLowerCase().includes(q))
      );
    })
    .slice()
    .sort((a, b) => (sortBy === "top" ? b.likes - a.likes : 0));

  return (
    <div className="app-shell">
      <Header search={search} onSearchChange={setSearch} />

      <div className="layout-grid">
        {/* LEFT SIDEBAR */}
        <aside className="sidebar-left">
          <div className="panel profile-panel">
            <div className="profile-top">
              <div className="avatar avatar-lg" style={{ backgroundColor: "#2563eb" }}>
                {currentUser.initials}
              </div>
              <div className="profile-info">
                <strong>{currentUser.name}</strong>
                <span>{currentUser.location}</span>
              </div>
              <span className="gear-icon" title="Cài đặt">⚙</span>
            </div>

            <div className="sidebar-group">
              <p className="group-label">TRANG CỦA BẠN</p>
              {myPages.map((item) => (
                <div key={item.id} className="mini-row">
                  <div className="mini-icon" style={{ backgroundColor: item.color }}>
                    {item.icon}
                  </div>
                  <div className="mini-text">
                    <strong>{item.name}</strong>
                    <span>{item.sub}</span>
                  </div>
                  <span className="pill-badge">{item.badge}</span>
                </div>
              ))}
              <button type="button" className="text-link">
                Xem tất cả
              </button>
            </div>

            <div className="sidebar-group">
              <p className="group-label">DỰ ÁN CỦA BẠN</p>
              {myProjects.map((item) => (
                <div key={item.id} className="mini-row">
                  <div className="mini-icon" style={{ backgroundColor: item.color }}>
                    {item.icon}
                  </div>
                  <div className="mini-text">
                    <strong>{item.name}</strong>
                    <span>{item.sub}</span>
                  </div>
                  <span className="pill-badge">{item.badge}</span>
                </div>
              ))}
              <button type="button" className="text-link">
                Xem tất cả
              </button>
            </div>
          </div>

          <Footer />
        </aside>

        {/* CENTER FEED COLUMN */}
        <main className="main-column">
          {/* Post Composer */}
          <form className="panel composer" onSubmit={handleCreatePost}>
            <div className="composer-top">
              <div className="avatar" style={{ backgroundColor: "#2563eb" }}>
                {currentUser.initials}
              </div>
              <input
                type="text"
                className="composer-input"
                placeholder="Chia sẻ điều gì đó với lớp Ứng dụng Web..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              />
              <button type="submit" className="post-submit-btn">
                Đăng
              </button>
            </div>

            <div className="composer-toolbar">
              <div className="composer-tags">
                <span>🖼 Hình ảnh</span>
                <span>🎬 Video</span>
                <span>📎 Đính kèm</span>
                <span># Hashtag</span>
              </div>
              <span className="composer-scope">Công khai ▾</span>
            </div>
          </form>

          {/* Feed Controls: Toggle Mount/Unmount + Sort */}
          <div className="feed-controls">
            <button
              type="button"
              className="toggle-feed-btn"
              onClick={() => setShowFeed((prev) => !prev)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>

            <div className="sort-control">
              <label htmlFor="sort-select">Sắp xếp:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recent">Mới nhất</option>
                <option value="top">Nhiều thích nhất</option>
              </select>
            </div>
          </div>

          {showFeed && <NewsFeed posts={visiblePosts} onLike={handleLike} />}
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="sidebar-right">
          <div className="panel">
            <h3 className="panel-title">Gợi ý kết nối</h3>
            <div className="suggest-list">
              {suggestions.map((person) => {
                const isConnected = connectedIds.includes(person.id);
                return (
                  <div key={person.id} className="mini-row">
                    <div className="avatar avatar-sm" style={{ backgroundColor: person.color }}>
                      {person.initials}
                    </div>
                    <div className="mini-text">
                      <strong>{person.name}</strong>
                      <span>{person.role}</span>
                    </div>
                    <button
                      type="button"
                      className={`connect-btn ${isConnected ? "is-connected" : ""}`}
                      onClick={() => toggleConnect(person.id)}
                      title={isConnected ? "Đã kết nối" : "Kết nối"}
                    >
                      {isConnected ? "✓" : "+"}
                    </button>
                  </div>
                );
              })}
            </div>
            <button type="button" className="text-link center-link">
              Xem thêm
            </button>
          </div>

          <div className="panel">
            <h3 className="panel-title">Trang & dự án nổi bật</h3>
            <div className="suggest-list">
              {popularPages.map((page) => (
                <div key={page.id} className="mini-row">
                  <div className="mini-icon" style={{ backgroundColor: page.color }}>
                    {page.icon}
                  </div>
                  <div className="mini-text">
                    <strong>{page.name}</strong>
                    <span>{page.sub}</span>
                  </div>
                  <span className="follow-dot">+</span>
                </div>
              ))}
            </div>
            <button type="button" className="text-link center-link">
              Xem tất cả gợi ý
            </button>
          </div>
        </aside>
      </div>

      <CatParade />
    </div>
  );
}

export default App;
