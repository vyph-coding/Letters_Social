import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section id="feed" className="feed">
      <div className="feed-title-row">
        <h2>Bảng tin ({posts.length} bài viết)</h2>
      </div>

      {posts.length === 0 ? (
        <div className="empty-card">Không tìm thấy bài viết phù hợp.</div>
      ) : (
        posts.map((post) => (
          <PostCard key={post.id} post={post} onLike={onLike} />
        ))
      )}
    </section>
  );
}

export default NewsFeed;
