import { useState } from "react";

const ANON_REACTIONS = ["❤️", "😂", "😮", "😢", "🐱"];

function PostCard({
  post,
  onLike,
  onRepost,
  onToggleSave,
  onAddComment,
  onDelete,
  onShare,
  onVotePoll,
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const [anonReactions, setAnonReactions] = useState({});

  const isLongPost = post.content.length > 120;

  function handleAnonReact(emoji) {
    setAnonReactions((prev) => ({
      ...prev,
      [emoji]: (prev[emoji] || 0) + 1,
    }));
    setShowReactionPicker(false);
  }

  console.log("Render PostCard:", post.id);

  const commentList = Array.isArray(post.comments) ? post.comments : [];

  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
  }

  /* ========================================================================
     ANONYMOUS / GHOST POST LAYOUT (Dashed Bubble + Time Only, No Action Icons)
     ======================================================================== */
  if (post.isAnonymous) {
    return (
      <article className="thread-post thread-post-anon">
        <div className="thread-rail">
          <div className="avatar anon-avatar" title="Người dùng ẩn danh">
            <i className="fa-solid fa-ghost" />
          </div>
        </div>

        <div className="thread-body">
          <div className="thread-header">
            <div className="thread-author-line">
              <strong className="thread-author">Ẩn danh</strong>
            </div>

            <button
              type="button"
              className="thread-delete-btn"
              onClick={() => onDelete(post.id)}
              title="Xóa bài viết"
              aria-label="Xóa bài viết"
            >
              <i className="fa-solid fa-ellipsis" />
            </button>
          </div>

          <div className="anon-bubble">
            <p className="anon-bubble-text">
              {post.content}{" "}
              {post.hashtag && <span className="post-hashtag">{post.hashtag}</span>}
            </p>

            {(post.mood || post.location || post.music) && (
              <div className="post-meta-chips">
                {post.mood && (
                  <span className="meta-chip">
                    <i className="fa-regular fa-heart" /> {post.mood}
                  </span>
                )}
                {post.location && (
                  <span className="meta-chip">
                    <i className="fa-solid fa-location-dot" /> {post.location}
                  </span>
                )}
                {post.music && (
                  <span className="meta-chip">
                    <i className="fa-solid fa-music" /> {post.music}
                  </span>
                )}
              </div>
            )}

            {post.image && (
              <div className="thread-image-wrap">
                <img src={post.image} alt="Ảnh đính kèm bài viết ẩn danh" />
              </div>
            )}
          </div>

          {/* Reactions + Time footer */}
          <div className="anon-footer-row">
            <div className="anon-react-wrap">
              <button
                type="button"
                className="thread-action-btn like-action"
                onClick={() => setShowReactionPicker((prev) => !prev)}
                title="Thả tương tác"
              >
                <i className="fa-regular fa-heart" />
                <i className="fa-regular fa-face-smile" />
              </button>

              {Object.entries(anonReactions).map(([emoji, count]) => (
                <button
                  key={emoji}
                  type="button"
                  className="anon-react-chip"
                  onClick={() => handleAnonReact(emoji)}
                >
                  <span>{emoji}</span>
                  <span>{count}</span>
                </button>
              ))}

              {showReactionPicker && (
                <div className="anon-react-picker">
                  {ANON_REACTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      className="emoji-pick-btn"
                      onClick={() => handleAnonReact(emoji)}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="anon-time-footer">
              <i className="fa-regular fa-clock" />
              <span>{post.expiresText || `Đăng lúc ${post.time}`}</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  /* ========================================================================
     STANDARD THREADS POST LAYOUT
     ======================================================================== */
  return (
    <article className="thread-post">
      {/* Left rail: Avatar + vertical thread connector line */}
      <div className="thread-rail">
        <div
          className="avatar"
          style={{ backgroundColor: post.avatarColor || "#3b82f6" }}
        >
          {post.initials || post.author.slice(0, 2).toUpperCase()}
        </div>
        {(commentList.length > 0 || showComments) && (
          <div className="thread-line" aria-hidden="true" />
        )}
      </div>

      {/* Right column: Threads-style content & Font Awesome action bar */}
      <div className="thread-body">
        <div className="thread-header">
          <div className="thread-author-line">
            <strong className="thread-author">{post.author}</strong>
            <span className="thread-handle">{post.handle || "@member"}</span>
            <span className="thread-dot">·</span>
            <span className="thread-time">{post.time}</span>
            {post.topic && <span className="topic-badge">{post.topic}</span>}
          </div>

          <button
            type="button"
            className="thread-delete-btn"
            onClick={() => onDelete(post.id)}
            title="Xóa bài viết"
            aria-label="Xóa bài viết"
          >
            <i className="fa-regular fa-trash-can" />
          </button>
        </div>

        <p className="thread-content">
          {expanded || !isLongPost
            ? post.content
            : post.content.slice(0, 120) + "..."}{" "}
          {post.hashtag && <span className="post-hashtag">{post.hashtag}</span>}
        </p>

        {isLongPost && (
          <button
            type="button"
            className="expand-btn"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "Thu gọn" : "Xem thêm"}
          </button>
        )}

        {(post.mood || post.location || post.music) && (
          <div className="post-meta-chips">
            {post.mood && (
              <span className="meta-chip">
                <i className="fa-regular fa-heart" /> {post.mood}
              </span>
            )}
            {post.location && (
              <span className="meta-chip">
                <i className="fa-solid fa-location-dot" />{" "}
                {typeof post.location === "object"
                  ? post.location.label || "Có vị trí đính kèm"
                  : post.location}
              </span>
            )}
            {post.music && (
              <span className="meta-chip">
                <i className="fa-solid fa-music" /> {post.music}
              </span>
            )}
          </div>
        )}

        {post.poll && post.poll.length > 0 && (
          <div className="post-poll">
            {(() => {
              const totalVotes = post.poll.reduce((s, o) => s + o.votes, 0);
              return post.poll.map((opt, idx) => {
                const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className="poll-option-btn"
                    onClick={() => onVotePoll && onVotePoll(post.id, idx)}
                  >
                    <span className="poll-option-fill" style={{ width: `${pct}%` }} />
                    <span className="poll-option-text">{opt.label}</span>
                    <span className="poll-option-pct">
                      {opt.votes > 0 ? `${pct}% (${opt.votes})` : "Bình chọn"}
                    </span>
                  </button>
                );
              });
            })()}
          </div>
        )}

        {post.image && (
          <div className="thread-image-wrap">
            <img src={post.image} alt="Ảnh đính kèm bài viết" />
          </div>
        )}

        {/* Exact Threads Font Awesome icon bar */}
        <div className="thread-actions">
          <button
            type="button"
            className={`thread-action-btn like-action ${post.liked ? "is-liked" : ""}`}
            onClick={() => onLike(post.id)}
            title={post.liked ? "Bỏ thích" : "Thích"}
            aria-label={post.liked ? "Bỏ thích" : "Thích"}
          >
            <i className={post.liked ? "fa-solid fa-heart" : "fa-regular fa-heart"} />
            <span>
              {post.liked ? "Đã thích" : "Thích"} ({post.likes})
            </span>
          </button>

          <button
            type="button"
            className={`thread-action-btn ${showComments ? "is-active" : ""}`}
            onClick={() => setShowComments((prev) => !prev)}
            title="Bình luận"
            aria-label="Bình luận"
          >
            <i className="fa-regular fa-comment" />
            <span>{commentList.length}</span>
          </button>

          <button
            type="button"
            className="thread-action-btn"
            onClick={() => onRepost(post.id)}
            title="Đăng lại"
            aria-label="Đăng lại"
          >
            <i className="fa-solid fa-retweet" />
            <span>{post.reposts ?? 0}</span>
          </button>

          <button
            type="button"
            className="thread-action-btn"
            onClick={() => onShare(post)}
            title="Chia sẻ"
            aria-label="Chia sẻ"
          >
            <i className="fa-regular fa-paper-plane" />
            <span>{post.shares ?? 0}</span>
          </button>

          <button
            type="button"
            className={`thread-action-btn ${post.saved ? "is-saved" : ""}`}
            onClick={() => onToggleSave(post.id)}
            title={post.saved ? "Bỏ lưu bài viết" : "Lưu bài viết"}
            aria-label={post.saved ? "Bỏ lưu bài viết" : "Lưu bài viết"}
          >
            <i className={post.saved ? "fa-solid fa-bookmark" : "fa-regular fa-bookmark"} />
          </button>
        </div>

        {/* Collapsible inline comment section */}
        {showComments && (
          <div className="thread-comments">
            {commentList.length === 0 ? (
              <p className="no-comments">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
            ) : (
              <div className="comment-list">
                {commentList.map((c) => (
                  <div key={c.id} className="comment-item">
                    <div className="comment-meta">
                      <strong>{c.author}</strong>
                      <span>{c.time}</span>
                    </div>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            )}

            <form className="comment-form" onSubmit={handleCommentSubmit}>
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Viết bình luận..."
              />
              <button type="submit">
                <i className="fa-regular fa-paper-plane" />
              </button>
            </form>
          </div>
        )}
      </div>
    </article>
  );
}

export default PostCard;
