import { useState } from "react";
import { currentUser, myProjects, quickHashtags } from "../data/posts";

const INITIAL_CHATS = [
  {
    id: "m1",
    name: "Nguyễn Minh Anh",
    handle: "@minhanh.dev",
    initials: "MA",
    color: "#3b82f6",
    messages: [
      { id: "msg1", fromMe: false, text: "Vy ơi bài Letters Social làm tới bước nào rồi?", time: "09:10" },
      { id: "msg2", fromMe: true, text: "Mình vừa thêm giao diện Threads với mấy bé mèo luôn nè!", time: "09:12" },
    ],
  },
  {
    id: "m2",
    name: "Trần Quốc Bảo",
    handle: "@quocbao.ui",
    initials: "QB",
    color: "#10b981",
    messages: [
      { id: "msg3", fromMe: false, text: "Gửi mình link Vercel xem thử với nha!", time: "09:40" },
    ],
  },
  {
    id: "m3",
    name: "Phạm Thu Hà",
    handle: "@thuha.code",
    initials: "TH",
    color: "#ec4899",
    messages: [
      { id: "msg4", fromMe: false, text: "Cảm ơn bạn đã chia sẻ bài useState nhé ♥", time: "10:05" },
    ],
  },
];

export function MessagesView() {
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState(INITIAL_CHATS[0].id);
  const [draft, setDraft] = useState("");

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  function handleSend(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat.id
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { id: `msg-${Date.now()}`, fromMe: true, text, time },
              ],
            }
          : chat
      )
    );
    setDraft("");
  }

  return (
    <section className="threads-container view-section">
      <div className="threads-feed-header">
        <h2><i className="fa-regular fa-paper-plane" /> Tin nhắn</h2>
      </div>

      <div className="messages-layout">
        <div className="chat-list">
          {chats.map((chat) => {
            const lastMsg = chat.messages[chat.messages.length - 1];
            return (
              <button
                key={chat.id}
                type="button"
                className={`chat-item ${chat.id === activeChat.id ? "is-active" : ""}`}
                onClick={() => setActiveChatId(chat.id)}
              >
                <div className="avatar avatar-sm" style={{ backgroundColor: chat.color }}>
                  {chat.initials}
                </div>
                <div className="mini-text">
                  <strong>{chat.name}</strong>
                  <span>{lastMsg?.text}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="chat-room">
          <div className="chat-room-header">
            <div className="avatar avatar-sm" style={{ backgroundColor: activeChat.color }}>
              {activeChat.initials}
            </div>
            <div>
              <strong>{activeChat.name}</strong>
              <span className="chat-handle"> {activeChat.handle}</span>
            </div>
          </div>

          <div className="chat-messages">
            {activeChat.messages.map((m) => (
              <div key={m.id} className={`chat-bubble ${m.fromMe ? "is-me" : ""}`}>
                <p>{m.text}</p>
                <span>{m.time}</span>
              </div>
            ))}
          </div>

          <form className="comment-form chat-input-bar" onSubmit={handleSend}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Nhắn tin cho ${activeChat.name}...`}
            />
            <button type="submit">
              <i className="fa-regular fa-paper-plane" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function ActivityView({ notifications, onMarkAllRead }) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <section className="threads-container view-section">
      <div className="threads-feed-header view-header-between">
        <h2><i className="fa-regular fa-heart" /> Hoạt động</h2>
        {unreadCount > 0 && (
          <button type="button" className="text-link" onClick={onMarkAllRead}>
            Đánh dấu tất cả đã đọc ({unreadCount})
          </button>
        )}
      </div>

      <div className="activity-list">
        {notifications.map((item) => (
          <div key={item.id} className={`activity-row ${item.read ? "" : "is-unread"}`}>
            <div className="activity-icon">
              <i className={item.read ? "fa-regular fa-bell" : "fa-solid fa-heart"} />
            </div>
            <div className="activity-content">
              <p>{item.text}</p>
              <span>{item.time}</span>
            </div>
            {!item.read && <span className="unread-dot" />}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProfileView({ posts, savedCount, onOpenNewThread }) {
  const myPosts = posts.filter((p) => p.author === currentUser.name);

  return (
    <section className="threads-container view-section">
      <div className="profile-banner-card">
        <div className="profile-hero-top">
          <div>
            <h2 className="profile-hero-name">{currentUser.name}</h2>
            <p className="profile-hero-handle">{currentUser.handle} · {currentUser.location}</p>
            <p className="profile-hero-bio">
              {currentUser.role} — Đam mê lập trình Web (React, PHP) & yêu mèo 🐱🌿
            </p>
          </div>
          <div className="avatar avatar-xl" style={{ backgroundColor: "#16a34a" }}>
            {currentUser.initials}
          </div>
        </div>

        <div className="profile-stats-row">
          <span><strong>{posts.length}</strong> bài trên bảng tin</span>
          <span>·</span>
          <span><strong>{savedCount}</strong> bài đã lưu</span>
          <span>·</span>
          <span><strong>{myProjects.length}</strong> dự án</span>
        </div>

        <button type="button" className="post-submit-btn" onClick={onOpenNewThread}>
          <i className="fa-solid fa-plus" /> Viết Thread mới
        </button>
      </div>

      <div className="threads-feed-header">
        <h2>Bài viết của bạn ({myPosts.length})</h2>
      </div>

      {myPosts.length === 0 ? (
        <div className="threads-empty">
          Bạn chưa đăng bài viết mới nào. Nhấn <strong>Thread mới</strong> để bắt đầu nhé!
        </div>
      ) : (
        <div className="profile-posts-mini">
          {myPosts.map((p) => (
            <div key={p.id} className="profile-mini-post">
              <div className="thread-author-line">
                <strong>{p.author}</strong>
                <span className="thread-time">· {p.time}</span>
              </div>
              <p>{p.content} <span className="post-hashtag">{p.hashtag}</span></p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function InsightsView({ posts }) {
  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  const totalComments = posts.reduce(
    (sum, p) => sum + (Array.isArray(p.comments) ? p.comments.length : 0),
    0
  );
  const totalReposts = posts.reduce((sum, p) => sum + (p.reposts ?? 0), 0);
  const totalShares = posts.reduce((sum, p) => sum + (p.shares ?? 0), 0);

  const topPosts = posts.slice().sort((a, b) => b.likes - a.likes).slice(0, 4);
  const maxLikes = Math.max(1, ...topPosts.map((p) => p.likes));

  return (
    <section className="threads-container view-section">
      <div className="threads-feed-header">
        <h2><i className="fa-solid fa-chart-column" /> Thông tin chi tiết</h2>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <span className="insight-label">Tổng bài viết</span>
          <strong>{posts.length}</strong>
        </div>
        <div className="insight-card">
          <span className="insight-label">Tổng lượt thích</span>
          <strong>{totalLikes}</strong>
        </div>
        <div className="insight-card">
          <span className="insight-label">Bình luận</span>
          <strong>{totalComments}</strong>
        </div>
        <div className="insight-card">
          <span className="insight-label">Đăng lại & Chia sẻ</span>
          <strong>{totalReposts + totalShares}</strong>
        </div>
      </div>

      <div className="insights-chart">
        <h3>Bài viết nổi bật nhất</h3>
        {topPosts.map((p) => (
          <div key={p.id} className="chart-row">
            <div className="chart-label">
              <strong>{p.author}</strong>
              <span>{p.likes} lượt thích</span>
            </div>
            <div className="chart-bar-bg">
              <div
                className="chart-bar-fill"
                style={{ width: `${Math.round((p.likes / maxLikes) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const EMOJI_LIST = ["😊", "🐱", "✨", "🔥", "💻", "🌿", "❤️", "🎉", "☕", "🐾"];
const MOOD_LIST = ["Đang vui vẻ", "Đang học React", "Đang chơi với mèo", "Đang uống trà sữa"];
const MUSIC_LIST = [
  "Lofi Chill Coding Beats",
  "Ghibli Piano Relax",
  "Acoustic Quán Cà Phê",
  "Meow Lo-Fi Study Mix",
];
const LOCATION_LIST = ["TP. Hồ Chí Minh", "Trường CĐ CNTT", "Quán Cà Phê Mèo", "Thư viện"];
const GIF_STICKERS = ["🐱 Meo nhảy múa", "💻 Đang fix bug", "🎉 Hoàn thành bài tập", "🌿 Chill trên đồng cỏ"];

export function NewThreadModal({ onClose, onPublish }) {
  const [text, setText] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [topic, setTopic] = useState("");
  const [showTopicPicker, setShowTopicPicker] = useState(false);

  const [image, setImage] = useState(null);
  const [activeTool, setActiveTool] = useState(null); // 'gif' | 'mood' | 'emoji' | 'sticker' | 'poll' | 'doc' | 'location' | 'music'
  const [mood, setMood] = useState("");
  const [location, setLocation] = useState("");
  const [music, setMusic] = useState("");
  const [gifTag, setGifTag] = useState("");
  const [docNote, setDocNote] = useState("");
  const [pollOptions, setPollOptions] = useState(["", ""]);
  const [hasPoll, setHasPoll] = useState(false);

  function toggleTool(tool) {
    if (tool === "poll") {
      setHasPoll((prev) => !prev);
    }
    setActiveTool((prev) => (prev === tool ? null : tool));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
  }

  function handlePollChange(index, value) {
    setPollOptions((prev) => prev.map((opt, i) => (i === index ? value : opt)));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleanedPoll = hasPoll
      ? pollOptions
          .map((opt) => opt.trim())
          .filter(Boolean)
          .map((label, idx) => ({ id: `opt-${idx}`, label, votes: 0 }))
      : null;

    if (!text.trim() && !image && !gifTag && !(cleanedPoll && cleanedPoll.length >= 2)) {
      return;
    }

    const combinedText = [text.trim(), gifTag ? `[GIF: ${gifTag}]` : "", docNote.trim() ? `📄 ${docNote.trim()}` : ""]
      .filter(Boolean)
      .join(" ");

    onPublish({
      content: combinedText || "Chia sẻ một Thread mới",
      hashtag: visibility === "anonymous" ? "" : topic || "#letterssocial",
      image,
      mood,
      location,
      music,
      poll: cleanedPoll && cleanedPoll.length >= 2 ? cleanedPoll : null,
      isAnonymous: visibility === "anonymous",
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box thread-modal" onClick={(e) => e.stopPropagation()}>
        {/* Exact Threads Modal Header */}
        <div className="modal-header">
          <button type="button" className="modal-cancel-btn" onClick={onClose}>
            Hủy
          </button>
          <strong>Thread mới</strong>
          <div className="modal-header-icons">
            <button
              type="button"
              className="modal-icon-btn"
              title="Bản nháp"
              onClick={() => toggleTool("doc")}
            >
              <i className="fa-regular fa-file-lines" />
            </button>
            <button
              type="button"
              className="modal-icon-btn"
              title="Chọn chủ đề"
              onClick={() => setShowTopicPicker((prev) => !prev)}
            >
              <i className="fa-solid fa-ellipsis" />
            </button>
          </div>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-composer-row">
            <div className="thread-rail">
              <div
                className="avatar"
                style={{ backgroundColor: visibility === "anonymous" ? "#334155" : "#16a34a" }}
              >
                {visibility === "anonymous" ? (
                  <i className="fa-solid fa-ghost" />
                ) : (
                  currentUser.initials
                )}
              </div>
              <div className="thread-line" aria-hidden="true" />
            </div>

            <div className="modal-input-col">
              {/* Author > Cộng đồng hoặc chủ đề */}
              <div className="modal-author-row">
                <strong>{visibility === "anonymous" ? "Ẩn danh" : currentUser.name}</strong>
                <span className="modal-chevron">›</span>
                <button
                  type="button"
                  className="topic-trigger"
                  onClick={() => setShowTopicPicker((prev) => !prev)}
                >
                  {topic || "Cộng đồng hoặc chủ đề"}
                </button>
              </div>

              {showTopicPicker && (
                <div className="hashtag-picker">
                  {quickHashtags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`hashtag-chip ${topic === tag ? "is-selected" : ""}`}
                      onClick={() => {
                        setTopic(topic === tag ? "" : tag);
                        setShowTopicPicker(false);
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}

              <textarea
                className="thread-textarea"
                rows="3"
                autoFocus
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Có gì mới?"
              />

              {/* Attached meta badges preview */}
              {(mood || location || music || gifTag) && (
                <div className="attached-pills">
                  {mood && (
                    <span className="attached-pill">
                      <i className="fa-regular fa-heart" /> {mood}
                      <button type="button" onClick={() => setMood("")}>×</button>
                    </span>
                  )}
                  {location && (
                    <span className="attached-pill">
                      <i className="fa-solid fa-location-dot" /> {location}
                      <button type="button" onClick={() => setLocation("")}>×</button>
                    </span>
                  )}
                  {music && (
                    <span className="attached-pill">
                      <i className="fa-solid fa-music" /> {music}
                      <button type="button" onClick={() => setMusic("")}>×</button>
                    </span>
                  )}
                  {gifTag && (
                    <span className="attached-pill">
                      <span className="gif-mini">GIF</span> {gifTag}
                      <button type="button" onClick={() => setGifTag("")}>×</button>
                    </span>
                  )}
                </div>
              )}

              {/* Image preview */}
              {image && (
                <div className="composer-preview">
                  <img src={image} alt="Ảnh đính kèm" />
                  <button
                    type="button"
                    className="remove-img-btn"
                    onClick={() => setImage(null)}
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* 9-Icon Threads Toolbar */}
              <div className="threads-modal-toolbar">
                <label className="tool-icon-btn" title="Thêm ảnh">
                  <i className="fa-regular fa-image" />
                  <input type="file" accept="image/*" hidden onChange={handleFileChange} />
                </label>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "gif" ? "is-active" : ""}`}
                  title="Chọn GIF"
                  onClick={() => toggleTool("gif")}
                >
                  <span className="gif-icon-box">GIF</span>
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "mood" ? "is-active" : ""}`}
                  title="Cảm xúc"
                  onClick={() => toggleTool("mood")}
                >
                  <i className="fa-regular fa-heart" />
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "emoji" ? "is-active" : ""}`}
                  title="Chèn Emoji"
                  onClick={() => toggleTool("emoji")}
                >
                  <i className="fa-regular fa-face-smile" />
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "sticker" ? "is-active" : ""}`}
                  title="Nhãn dán mèo"
                  onClick={() => toggleTool("sticker")}
                >
                  <i className="fa-regular fa-note-sticky" />
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${hasPoll ? "is-active" : ""}`}
                  title="Tạo bình chọn (Poll)"
                  onClick={() => toggleTool("poll")}
                >
                  <i className="fa-solid fa-bars-staggered" />
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "doc" ? "is-active" : ""}`}
                  title="Đính kèm ghi chú"
                  onClick={() => toggleTool("doc")}
                >
                  <i className="fa-regular fa-file-lines" />
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "location" ? "is-active" : ""}`}
                  title="Thêm vị trí"
                  onClick={() => toggleTool("location")}
                >
                  <i className="fa-solid fa-location-dot" />
                </button>

                <button
                  type="button"
                  className={`tool-icon-btn ${activeTool === "music" ? "is-active" : ""}`}
                  title="Thêm nhạc đang nghe"
                  onClick={() => toggleTool("music")}
                >
                  <i className="fa-solid fa-music" />
                </button>
              </div>

              {/* Active Tool Sub-Panels */}
              {activeTool === "emoji" && (
                <div className="tool-subpanel">
                  {EMOJI_LIST.map((em) => (
                    <button
                      key={em}
                      type="button"
                      className="emoji-pick-btn"
                      onClick={() => setText((prev) => prev + em)}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "gif" && (
                <div className="tool-subpanel">
                  {GIF_STICKERS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`hashtag-chip ${gifTag === g ? "is-selected" : ""}`}
                      onClick={() => setGifTag(gifTag === g ? "" : g)}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "mood" && (
                <div className="tool-subpanel">
                  {MOOD_LIST.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`hashtag-chip ${mood === m ? "is-selected" : ""}`}
                      onClick={() => setMood(mood === m ? "" : m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "sticker" && (
                <div className="tool-subpanel">
                  {["🐾 Meo meo!", "🐱 Boss đang nhìn", "🌿 Chill thôi"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className="hashtag-chip"
                      onClick={() => setText((prev) => `${prev} ${st}`.trim())}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "location" && (
                <div className="tool-subpanel">
                  {LOCATION_LIST.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      className={`hashtag-chip ${location === loc ? "is-selected" : ""}`}
                      onClick={() => setLocation(location === loc ? "" : loc)}
                    >
                      <i className="fa-solid fa-location-dot" /> {loc}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "music" && (
                <div className="tool-subpanel">
                  {MUSIC_LIST.map((song) => (
                    <button
                      key={song}
                      type="button"
                      className={`hashtag-chip ${music === song ? "is-selected" : ""}`}
                      onClick={() => setMusic(music === song ? "" : song)}
                    >
                      <i className="fa-solid fa-music" /> {song}
                    </button>
                  ))}
                </div>
              )}

              {activeTool === "doc" && (
                <div className="tool-subpanel-col">
                  <input
                    type="text"
                    className="tool-text-input"
                    value={docNote}
                    onChange={(e) => setDocNote(e.target.value)}
                    placeholder="Nhập ghi chú / tên tài liệu đính kèm..."
                  />
                </div>
              )}

              {hasPoll && (
                <div className="tool-subpanel-col poll-builder">
                  <span className="poll-title">
                    <i className="fa-solid fa-bars-staggered" /> Tạo bình chọn
                  </span>
                  {pollOptions.map((opt, idx) => (
                    <input
                      key={idx}
                      type="text"
                      className="tool-text-input"
                      value={opt}
                      onChange={(e) => handlePollChange(idx, e.target.value)}
                      placeholder={`Lựa chọn ${idx + 1}...`}
                    />
                  ))}
                  {pollOptions.length < 4 && (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setPollOptions((prev) => [...prev, ""])}
                    >
                      + Thêm lựa chọn
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <select
              className="scope-select"
              value={visibility}
              onChange={(e) => setVisibility(e.target.value)}
              aria-label="Chế độ đăng bài"
            >
              <option value="public">Công khai</option>
              <option value="anonymous">Ẩn danh (24h)</option>
            </select>
            <button type="submit" className="post-submit-btn">
              Đăng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
