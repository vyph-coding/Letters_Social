import { useState } from "react";
import { currentUser, quickHashtags } from "../data/posts";

export function ProfileView({ posts, savedCount, onOpenNewThread }) {
  const myPosts = posts.filter((p) => p.author === currentUser.name);

  return (
    <section className="threads-container view-section">
      <div className="profile-banner-card">
        <div className="profile-hero-top">
          <div>
            <h2 className="profile-hero-name">{currentUser.name}</h2>
            <p className="profile-hero-handle">
              {currentUser.handle} · {currentUser.location}
            </p>
            <p className="profile-hero-bio">
              {currentUser.role} — Đam mê lập trình Web (React, PHP) &amp; yêu mèo 🐱🌿
            </p>
          </div>
          <div className="avatar avatar-xl" style={{ backgroundColor: "#16a34a" }}>
            {currentUser.initials}
          </div>
        </div>

        <div className="profile-stats-row">
          <span><strong>{savedCount}</strong> bài đã lưu</span>
          <span>·</span>
          <span><strong>{myPosts.length}</strong> bài của bạn</span>
        </div>

        <button type="button" className="post-submit-btn" onClick={onOpenNewThread}>
          <i className="fa-solid fa-plus" /> Bài viết mới
        </button>
      </div>

      <div className="threads-feed-header">
        <h2>Bài viết của bạn ({myPosts.length})</h2>
      </div>

      {myPosts.length === 0 ? (
        <div className="threads-empty">
          Bạn chưa đăng bài viết mới nào. Nhấn <strong>Bài viết mới</strong> để bắt đầu nhé!
        </div>
      ) : (
        <div className="profile-posts-mini">
          {myPosts.map((p) => (
            <div key={p.id} className="profile-mini-post">
              <div className="thread-author-line">
                <strong>{p.author}</strong>
                <span className="thread-time">· {p.time}</span>
              </div>
              <p>
                {p.content} <span className="post-hashtag">{p.hashtag}</span>
              </p>
            </div>
          ))}
        </div>
      )}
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
          <strong>Bài viết mới</strong>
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
            <button
              type="submit"
              className="post-submit-btn"
              disabled={
                !text.trim() &&
                !image &&
                !gifTag &&
                !(hasPoll && pollOptions.filter((o) => o.trim()).length >= 2)
              }
            >
              Đăng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
