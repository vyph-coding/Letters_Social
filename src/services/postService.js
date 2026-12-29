const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(API_URL + "?_limit=5", { signal });
  if (!response.ok) {
    throw new Error("Không tải được bài viết");
  }
  const data = await response.json();

  // Ánh xạ dữ liệu API về đúng cấu trúc PostCard cũ.
  return data.map((item) => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    handle: `@user${item.userId}.api`,
    initials: `U${item.userId}`,
    avatarColor: "#0ea5e9",
    time: "Từ API",
    topic: "Công nghệ",
    hashtag: "#api",
    content: item.body,
    likes: 0,
    liked: false,
    reposts: 0,
    shares: 0,
    saved: false,
    image: null,
    comments: [],
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic || "Chia sẻ",
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) {
    throw new Error("Gửi bài viết thất bại");
  }
  return response.json();
}
