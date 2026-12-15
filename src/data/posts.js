export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    initials: "MA",
    avatarColor: "#3b82f6",
    time: "08:30",
    content: "Hôm nay bắt đầu học React!",
    hashtag: "#reactjs",
    likes: 4,
    comments: 6,
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    initials: "QB",
    avatarColor: "#10b981",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên.",
    hashtag: "#component",
    likes: 7,
    comments: 9,
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    initials: "HN",
    avatarColor: "#f59e0b",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện.",
    hashtag: "#props",
    likes: 2,
    comments: 3,
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    initials: "TH",
    avatarColor: "#ec4899",
    time: "11:20",
    content: "State thay đổi, giao diện cập nhật.",
    hashtag: "#useState",
    likes: 9,
    comments: 12,
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    initials: "GH",
    avatarColor: "#8b5cf6",
    time: "13:45",
    content: "Cùng xây dựng Letters Social Mini!",
    hashtag: "#letterssocial",
    likes: 3,
    comments: 5,
  },
];

export const currentUser = {
  name: "Phạm Vy",
  initials: "PV",
  location: "TP. Hồ Chí Minh",
  role: "Sinh viên CĐ CNTT",
};

export const myPages = [
  { id: "p1", name: "Lớp Ứng Dụng Web", sub: "Cộng đồng học tập", badge: 2, color: "#38bdf8", icon: "W" },
  { id: "p2", name: "CLB Tin Học", sub: "Hoạt động sinh viên", badge: 1, color: "#6366f1", icon: "IT" },
];

export const myProjects = [
  { id: "pr1", name: "Letters Social", sub: "React + Vite", badge: 5, color: "#ef4444", icon: "LS" },
  { id: "pr2", name: "BurgerHouse POS", sub: "React & MongoDB", badge: 2, color: "#111827", icon: "BH" },
  { id: "pr3", name: "VELORA Store", sub: "PHP & MySQL", badge: 1, color: "#15803d", icon: "VL" },
];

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
