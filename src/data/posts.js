export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh.dev",
    initials: "MA",
    avatarColor: "#3b82f6",
    time: "08:30",
    content: "Hôm nay bắt đầu học React!",
    topic: "Học tập",
    hashtag: "#reactjs",
    likes: 100,
    liked: false,
    reposts: 1,
    shares: 2,
    saved: false,
    image: null,
    comments: [
      { id: "c1", author: "Phạm Vy", time: "08:35", text: "Cố lên nha, React siêu vui luôn!" },
    ],
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao.ui",
    initials: "QB",
    avatarColor: "#10b981",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên.",
    topic: "Công nghệ",
    hashtag: "#component",
    likes: 7,
    liked: false,
    reposts: 2,
    shares: 3,
    saved: false,
    image: null,
    comments: [
      { id: "c2", author: "Lê Hoài Nam", time: "09:20", text: "Chia sẻ tách component gọn ghê!" },
    ],
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "@hoainam.js",
    initials: "HN",
    avatarColor: "#f59e0b",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện.",
    topic: "Học tập",
    hashtag: "#props",
    likes: 2,
    liked: false,
    reposts: 0,
    shares: 1,
    saved: false,
    image: null,
    comments: [],
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    handle: "@thuha.code",
    initials: "TH",
    avatarColor: "#ec4899",
    time: "11:20",
    content:
      "State thay đổi, giao diện cập nhật. Khi kết hợp Conditional Rendering bằng if, toán tử ba ngôi (? :) và toán tử && trong JSX, mình có thể ẩn/hiện biểu mẫu, lọc bài viết theo chủ đề và thu gọn nội dung dài rất gọn gàng!",
    topic: "Công nghệ",
    hashtag: "#useState",
    likes: 9,
    liked: false,
    reposts: 3,
    shares: 4,
    saved: true,
    image: null,
    comments: [
      { id: "c3", author: "Võ Gia Huy", time: "11:25", text: "Nhớ đừng sửa trực tiếp state nhé!" },
    ],
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "@giahuy.web",
    initials: "GH",
    avatarColor: "#8b5cf6",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini!",
    topic: "Chia sẻ",
    hashtag: "#letterssocial",
    likes: 3,
    liked: false,
    reposts: 1,
    shares: 1,
    saved: false,
    image: null,
    comments: [],
  },
];

export const initialNotifications = [
  {
    id: "n1",
    text: "Nguyễn Minh Anh đã thích bài viết của bạn.",
    time: "2 phút trước",
    read: false,
  },
  {
    id: "n2",
    text: "Trần Quốc Bảo đã nhắc đến bạn trong #reactjs.",
    time: "15 phút trước",
    read: false,
  },
  {
    id: "n3",
    text: "Phạm Thu Hà đã bắt đầu theo dõi bạn.",
    time: "1 giờ trước",
    read: true,
  },
];

export const quickHashtags = ["#reactjs", "#cntt", "#meo", "#hocweb", "#letterssocial"];

export const currentUser = {
  name: "Phạm Vy",
  handle: "@vypham.dev",
  initials: "PV",
  location: "TP. Hồ Chí Minh",
  role: "Sinh viên CĐ CNTT",
};

export const suggestions = [
  { id: "s1", name: "Nguyễn Minh Anh", role: "Frontend Developer", initials: "MA", color: "#3b82f6" },
  { id: "s2", name: "Trần Quốc Bảo", role: "UI/UX Designer", initials: "QB", color: "#10b981" },
  { id: "s3", name: "Phạm Thu Hà", role: "React Developer", initials: "TH", color: "#ec4899" },
];

export const popularPages = [
  { id: "pop1", name: "React Việt Nam", sub: "Frontend Community", color: "#0ea5e9", icon: "R" },
  { id: "pop2", name: "GitHub", sub: "Nền tảng mã nguồn", color: "#ea580c", icon: "GH" },
  { id: "pop3", name: "Vite JS", sub: "Build Tool Siêu Nhanh", color: "#111827", icon: "V" },
];
