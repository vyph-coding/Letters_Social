import { useEffect, useRef, useState } from "react";
import Header, { CatLogoSvg } from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import CatParade from "./components/CatParade";
import MeadowBackground from "./components/MeadowBackground";
import { NewThreadModal, ProfileView } from "./components/ThreadsViews";
import {
  currentUser,
  initialNotifications,
  initialPosts,
  popularPages,
  quickHashtags,
  suggestions,
} from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [activeNav, setActiveNav] = useState("for-you");
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [newContent, setNewContent] = useState("");
  const [newTopic, setNewTopic] = useState("Chia sẻ");
  const [formError, setFormError] = useState("");
  const [postVisibility, setPostVisibility] = useState("public"); // 'public' | 'anonymous'
  const [selectedHashtag, setSelectedHashtag] = useState("#letterssocial");
  const [showHashtagPicker, setShowHashtagPicker] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const [connectedIds, setConnectedIds] = useState([]);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [toast, setToast] = useState("");

  const fileInputRef = useRef(null);

  console.log("Render App");

  function showToastMessage(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  }

  function handleLike(id) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  }

  function handleRepost(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, reposts: (post.reposts ?? 0) + 1 } : post
      )
    );
    showToastMessage("Đã đăng lại bài viết!");
  }

  function handleToggleSave(id) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        const nextSaved = !post.saved;
        showToastMessage(nextSaved ? "Đã lưu bài viết!" : "Đã bỏ lưu bài viết");
        return { ...post, saved: nextSaved };
      })
    );
  }

  function handleAddComment(postId, text) {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const newComment = {
      id: `c-${Date.now()}`,
      author: currentUser.name,
      time,
      text,
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), newComment] }
          : post
      )
    );
  }

  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    showToastMessage("Đã xóa bài viết");
  }

  async function handleSharePost(post) {
    const shareText = `${post.author}: "${post.content}" ${post.hashtag || ""}`.trim();
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Fallback if clipboard API unavailable
    }
    setPosts((prev) =>
      prev.map((item) =>
        item.id === post.id ? { ...item, shares: (item.shares ?? 0) + 1 } : item
      )
    );
    showToastMessage("Đã sao chép nội dung bài viết!");
  }

  function handleImageSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPreviewImage(objectUrl);
  }

  function addNewPost(payload) {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const isAnon = Boolean(payload.isAnonymous);

    const created = {
      id: Date.now(),
      author: isAnon ? "Ẩn danh" : currentUser.name,
      handle: isAnon ? "" : currentUser.handle,
      initials: isAnon ? "?" : currentUser.initials,
      avatarColor: isAnon ? "#334155" : "#16a34a",
      time,
      isAnonymous: isAnon,
      expiresText: isAnon ? "Còn 24 giờ" : "",
      content: payload.content || "Chia sẻ một khoảnh khắc mới",
      topic: payload.topic || "Chia sẻ",
      hashtag: payload.hashtag || (isAnon ? "" : "#letterssocial"),
      likes: 0,
      liked: false,
      reposts: 0,
      shares: 0,
      saved: false,
      image: payload.image || null,
      mood: payload.mood || "",
      location: payload.location || "",
      music: payload.music || "",
      poll: payload.poll || null,
      comments: [],
    };

    setPosts((prev) => [created, ...prev]);
    setActiveNav("for-you");
    showToastMessage(isAnon ? "Đã đăng bài viết ẩn danh (24h)!" : "Đã đăng bài viết!");
  }

  function handleVotePoll(postId, optionIndex) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || !post.poll) return post;
        return {
          ...post,
          poll: post.poll.map((opt, idx) =>
            idx === optionIndex ? { ...opt, votes: opt.votes + 1 } : opt
          ),
        };
      })
    );
  }

  function handleCreatePost(e) {
    e.preventDefault();
    const trimmed = newContent.trim();
    if (!trimmed && !previewImage) {
      setFormError("Vui lòng nhập nội dung trước khi đăng bài!");
      return;
    }
    setFormError("");
    addNewPost({
      content: trimmed,
      topic: newTopic,
      hashtag: postVisibility === "anonymous" ? "" : selectedHashtag,
      image: previewImage,
      isAnonymous: postVisibility === "anonymous",
    });
    setNewContent("");
    setPreviewImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function toggleConnect(id) {
    setConnectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleMarkAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const savedCount = posts.filter((p) => p.saved).length;
  const hasActiveFilter = selectedTopic !== "Tất cả" || likedOnly;

  const filteredPosts = posts
    .filter((post) => {
      if (activeNav === "saved" && !post.saved) return false;
      const matchTopic =
        selectedTopic === "Tất cả" || post.topic === selectedTopic;
      const matchLiked = !likedOnly || post.liked;
      if (!matchTopic || !matchLiked) return false;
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
    <div className={`app-shell ${darkMode ? "theme-dark" : "theme-light"}`}>
      <MeadowBackground darkMode={darkMode} />

      <Header
        search={search}
        onSearchChange={setSearch}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        feedTab={activeNav === "saved" ? "saved" : "all"}
        onChangeFeedTab={(tab) => setActiveNav(tab === "saved" ? "saved" : "for-you")}
      />

      <div className="layout-grid">
        {/* LEFT SIDEBAR: Exact Threads 8-item Navigation Menu */}
        <aside className="sidebar-left">
          <div className="panel threads-menu-panel">
            <div className="threads-brand-row">
              <div className="brand-logo brand-logo-sm">
                <CatLogoSvg />
              </div>
              <span>Letters Social</span>
            </div>

            <nav className="threads-nav" aria-label="Menu Threads">
              <button
                type="button"
                className={`threads-nav-btn ${activeNav === "for-you" ? "is-active" : ""}`}
                onClick={() => setActiveNav("for-you")}
              >
                <i className="fa-solid fa-house" />
                <span>Dành cho bạn</span>
              </button>

              <button
                type="button"
                className="threads-nav-btn"
                onClick={() => setShowNewThreadModal(true)}
              >
                <i className="fa-solid fa-plus" />
                <span>Bài viết mới</span>
              </button>

              <button
                type="button"
                className={`threads-nav-btn ${activeNav === "profile" ? "is-active" : ""}`}
                onClick={() => setActiveNav("profile")}
              >
                <i className="fa-regular fa-user" />
                <span>Trang cá nhân</span>
              </button>
            </nav>
          </div>

          <Footer />
        </aside>

        {/* CENTER COLUMN */}
        <main className="main-column">
          {activeNav === "profile" ? (
            <ProfileView
              posts={posts}
              savedCount={savedCount}
              onOpenNewThread={() => setShowNewThreadModal(true)}
            />
          ) : (
            <>
              {/* Bài 2: Ẩn/hiện Form đăng bài (&& và ? :) */}
              {activeNav === "for-you" && (
                <div className="form-toggle-row">
                  <button
                    type="button"
                    className="post-submit-btn"
                    onClick={() => setShowForm((v) => !v)}
                  >
                    {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
                  </button>
                </div>
              )}

              {activeNav === "for-you" && showForm && (
                    <form className="panel composer" onSubmit={handleCreatePost}>
                      <div className="composer-top">
                        <div
                          className="avatar"
                          style={{
                            backgroundColor:
                              postVisibility === "anonymous" ? "#334155" : "#16a34a",
                          }}
                        >
                          {postVisibility === "anonymous" ? (
                            <i className="fa-solid fa-ghost" />
                          ) : (
                            currentUser.initials
                          )}
                        </div>
                        <input
                          type="text"
                          className="composer-input"
                          placeholder={
                            postVisibility === "anonymous"
                              ? "Viết suy nghĩ ẩn danh (tự ẩn sau 24 giờ)..."
                              : "Bắt đầu một chủ đề mới..."
                          }
                          value={newContent}
                          onChange={(e) => {
                            setNewContent(e.target.value);
                            if (formError) setFormError("");
                          }}
                        />
                        <button
                          type="submit"
                          className="post-submit-btn"
                          disabled={!newContent.trim() && !previewImage}
                        >
                          Đăng
                        </button>
                      </div>

                      {formError && <p className="form-error">{formError}</p>}

                      {previewImage && (
                        <div className="composer-preview">
                          <img src={previewImage} alt="Xem trước ảnh tải lên" />
                          <button
                            type="button"
                            className="remove-img-btn"
                            onClick={() => {
                              setPreviewImage(null);
                              if (fileInputRef.current) fileInputRef.current.value = "";
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      )}

                      {showHashtagPicker && (
                        <div className="hashtag-picker">
                          {quickHashtags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              className={`hashtag-chip ${selectedHashtag === tag ? "is-selected" : ""}`}
                              onClick={() => setSelectedHashtag(tag)}
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="composer-toolbar">
                        <div className="composer-tags">
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleImageSelect}
                          />
                          <button
                            type="button"
                            className="composer-tool-btn"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <i className="fa-regular fa-image" /> Thêm ảnh
                          </button>
                          <button
                            type="button"
                            className={`composer-tool-btn ${showHashtagPicker ? "is-active" : ""}`}
                            onClick={() => setShowHashtagPicker((prev) => !prev)}
                          >
                            <i className="fa-solid fa-hashtag" /> {selectedHashtag.replace("#", "")}
                          </button>
                        </div>
                        <div className="composer-right-selects">
                          <select
                            className="scope-select"
                            value={newTopic}
                            onChange={(e) => setNewTopic(e.target.value)}
                            aria-label="Chọn chủ đề bài viết"
                          >
                            <option value="Học tập">Học tập</option>
                            <option value="Công nghệ">Công nghệ</option>
                            <option value="Chia sẻ">Chia sẻ</option>
                          </select>
                          <select
                            className="scope-select"
                            value={postVisibility}
                            onChange={(e) => setPostVisibility(e.target.value)}
                            aria-label="Chế độ hiển thị bài viết"
                          >
                            <option value="public">Công khai</option>
                            <option value="anonymous">Ẩn danh</option>
                          </select>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* Bài 4, 5C & Nâng cao: Bộ lọc chủ đề, đã thích, đếm bài & Xóa bộ lọc */}
                  <div className="panel filter-bar">
                    <div className="filter-group">
                      <label htmlFor="topic-filter">Chủ đề:</label>
                      <select
                        id="topic-filter"
                        className="scope-select"
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
                      >
                        <option value="Tất cả">Tất cả</option>
                        <option value="Học tập">Học tập</option>
                        <option value="Công nghệ">Công nghệ</option>
                        <option value="Chia sẻ">Chia sẻ</option>
                      </select>

                      <label className="liked-checkbox">
                        <input
                          type="checkbox"
                          checked={likedOnly}
                          onChange={(e) => setLikedOnly(e.target.checked)}
                        />
                        <span>Chỉ xem bài đã thích</span>
                      </label>
                    </div>

                    <div className="filter-meta">
                      <span className="filter-count">
                        Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
                      </span>
                      {hasActiveFilter && (
                        <button
                          type="button"
                          className="clear-filter-btn"
                          onClick={() => {
                            setSelectedTopic("Tất cả");
                            setLikedOnly(false);
                          }}
                        >
                          Xóa bộ lọc
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Feed Controls: Mount/Unmount Toggle + Sort */}
                  <div className="feed-controls">
                    <div className="feed-tabs">
                      <button
                        type="button"
                        className="toggle-feed-btn"
                        onClick={() => setShowFeed((prev) => !prev)}
                      >
                        {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
                      </button>
                    </div>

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

                  {showFeed && (
                    <NewsFeed
                      posts={filteredPosts}
                      onLike={handleLike}
                      onRepost={handleRepost}
                      onToggleSave={handleToggleSave}
                      onAddComment={handleAddComment}
                      onDelete={handleDeletePost}
                      onShare={handleSharePost}
                      onVotePoll={handleVotePoll}
                    />
                  )}
            </>
          )}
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
              </div>
            </aside>
          </div>

          <CatParade />

          {showNewThreadModal && (
            <NewThreadModal
              onClose={() => setShowNewThreadModal(false)}
              onPublish={(payload) => addNewPost(payload)}
            />
          )}

          {toast && <div className="toast-banner">{toast}</div>}
      </div>
      );
}

      export default App;
