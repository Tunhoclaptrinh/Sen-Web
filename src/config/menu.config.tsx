import React from "react";
import {
  BankOutlined,
  FileImageOutlined,
  PictureOutlined,
  UserOutlined,
  DashboardOutlined,
  TrophyOutlined,
  BookOutlined,
  QrcodeOutlined,
  BellOutlined,
} from "@ant-design/icons";

export interface IMenuItem {
  key?: string;
  path?: string;
  name: string;
  icon?: React.ReactNode;
  routes?: IMenuItem[];
  children?: IMenuItem[]; // Some versions of ProLayout use children
  accessFilter?: string[];
  hideInMenu?: boolean;
  disabled?: boolean;
}

// ================= ADMIN MENU =================
export const adminMenu: IMenuItem[] = [
  {
    key: "admin-dashboard",
    path: "/admin/dashboard",
    name: "Dashboard",
    icon: <DashboardOutlined />,
  },
  {
    key: "content-management",
    name: "Quản lý Nội dung",
    icon: <BankOutlined />,
    children: [
      {
        key: "categories",
        path: "/admin/categories",
        name: "Danh mục Văn hóa",
      },
      {
        key: "sites",
        path: "/admin/heritage-sites",
        name: "Di sản Văn hóa",
      },
      {
        key: "artifacts",
        path: "/admin/artifacts",
        name: "Hiện vật Lịch sử",
      },
      {
        key: "history",
        path: "/admin/history",
        name: "Bài viết văn hóa",
      },
      {
        key: "exhibitions",
        path: "/admin/exhibitions",
        name: "Triển lãm ảo",
      },
    ],
  },
  {
    key: "game-management",
    name: "Quản lý Game",
    icon: <TrophyOutlined />,
    children: [
      {
        key: "chapters",
        path: "/admin/chapters",
        name: "Chương",
      },
      {
        key: "levels",
        path: "/admin/levels",
        name: "Màn chơi",
      },
      {
        key: "characters",
        path: "/admin/characters",
        name: "Nhân vật Game",
      },
      {
        key: "quests",
        path: "/admin/quests",
        name: "Nhiệm vụ",
      },
      {
        key: "assets",
        path: "/admin/assets",
        name: "Đối tượng Quét (QR)",
      },
      {
        key: "badges",
        path: "/admin/badges",
        name: "Huy hiệu & Thành tựu",
      },
      {
        key: "shop",
        path: "/admin/shop",
        name: "Cửa hàng vật phẩm",
      },
      {
        key: "leaderboard",
        path: "/admin/leaderboard",
        name: "Bảng xếp hạng",
      },
      {
        key: "welfare",
        path: "/admin/welfare",
        name: "Quản lý phúc lợi",
      },
    ],
  },
  {
    key: "education-community",
    name: "Giáo dục & Cộng đồng",
    icon: <BookOutlined />,
    children: [
      {
        key: "learning",
        path: "/admin/learning",
        name: "Bài ôn tập",
      },
      {
        key: "reviews",
        path: "/admin/reviews",
        name: "Đánh giá & Phản hồi",
      },
    ],
  },
  {
    key: "notifications",
    path: "/admin/notifications",
    name: "Phát thông báo",
    icon: <BellOutlined />,
  },
  {
    key: "users",
    path: "/admin/users",
    name: "Người dùng",
    icon: <UserOutlined />,
  },
];

// ================= CUSTOMER MENU =================
export const customerMenu: IMenuItem[] = [
  {
    key: "dashboard",
    path: "/game/dashboard",
    name: "Tổng quan",
    icon: <DashboardOutlined />,
  },
  {
    key: "chapters",
    path: "/game/chapters",
    name: "Hành trình Di sản",
    icon: <TrophyOutlined />,
  },
  {
    key: "scan",
    path: "/game/scan",
    name: "Quét QR Tầm Bảo",
    icon: <QrcodeOutlined />,
  },
];

// ================= RESEARCHER MENU =================
export const researcherMenu: IMenuItem[] = [
  {
    name: "QUẢN LÝ NỘI DUNG",
    path: "/__group__/content",
    disabled: true,
    key: "group-content",
  },
  {
    key: "heritage",
    path: "/researcher/heritage-sites",
    name: "Di sản Văn hóa",
    icon: <BankOutlined />,
  },
  {
    key: "artifacts",
    path: "/researcher/artifacts",
    name: "Hiện vật Lịch sử",
    icon: <FileImageOutlined />,
  },
  {
    key: "exhibitions",
    path: "/researcher/exhibitions",
    name: "Triển lãm",
    icon: <PictureOutlined />,
  },
  {
    key: "articles",
    path: "/researcher/history",
    name: "Bài viết văn hóa",
    icon: <BookOutlined />,
  },
  {
    name: "QUẢN LÝ SỰ KIỆN & GAME",
    path: "/__group__/game",
    disabled: true,
    key: "group-game",
  },
  {
    key: "learning",
    path: "/researcher/learning",
    name: "Bài học ôn tập",
    icon: <BookOutlined />,
  },
  {
    key: "game-content",
    name: "Nội dung Game",
    icon: <TrophyOutlined />,
    children: [
      {key: "chapters", path: "/researcher/chapters", name: "Chương"},
      {key: "levels", path: "/researcher/levels", name: "Màn chơi"},
    ],
  },
];
