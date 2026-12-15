function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-author-wrap">
          <div
            className="avatar"
            style={{ backgroundColor: post.avatarColor || "#3b82f6" }}
          >
            {post.initials || post.author.slice(0, 2).toUpperCase()}
          </div>
          <div className="post-meta">
            <strong>{post.author}</strong>
            <span>{post.time} • Công khai</span>
          </div>
        </div>
        <span className="post-more">•••</span>
      </div>

      <p className="post-content">
        {post.content}{" "}
        {post.hashtag && <span className="post-hashtag">{post.hashtag}</span>}
      </p>

      <div className="post-actions">
        <div className="post-action-left">
          <button
            type="button"
            className="like-btn"
            onClick={() => onLike(post.id)}
          >
            <span className="heart-icon">♥</span>
            <span>Thích</span>
          </button>
          <span className="likes-count">{post.likes} lượt thích</span>
          <span className="comment-count">💬 {post.comments ?? 0}</span>
        </div>

        <span className="share-icon" title="Chia sẻ">
          ↗
        </span>
      </div>
    </article>
  );
}

export default PostCard;
