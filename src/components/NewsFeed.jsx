import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  onLike,
  onRepost,
  onToggleSave,
  onAddComment,
  onDelete,
  onShare,
  onVotePoll,
}) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section id="feed" className="threads-container">
      <div className="threads-feed-header">
        <h2>Bảng tin ({posts.length} bài viết)</h2>
      </div>

      {posts.length === 0 ? (
        <div className="threads-empty">Chưa có bài viết nào trong mục này.</div>
      ) : (
        <div className="threads-list">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={onLike}
              onRepost={onRepost}
              onToggleSave={onToggleSave}
              onAddComment={onAddComment}
              onDelete={onDelete}
              onShare={onShare}
              onVotePoll={onVotePoll}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NewsFeed;
