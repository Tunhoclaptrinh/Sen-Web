import React, { lazy, Suspense } from "react";
import { RouteObject } from "react-router-dom";

// Layouts
import MainLayout from "@/layouts/MainLayout";
import CustomerLayout from "@/layouts/CustomerLayout";
import AuthLayout from "@/layouts/AuthLayout";
import Loading from "@/components/common/Loading";
// import AuthGuard from "@/components/common/guards/AuthGuard";
import { RoleGuard } from "./RouteGuards";

// Lazy load pages
const Home = lazy(() => import("@/pages/Home"));
const Products = lazy(() => import("@/pages/Products"));
const Login = lazy(() => import("@/pages/Auth"));

// Public Browse Pages (User Friendly)
const HeritageBrowsePage = lazy(() => import("@/pages/Heritage/HeritageBrowsePage"));
const ArtifactBrowsePage = lazy(() => import("@/pages/Artifact/ArtifactBrowsePage"));
const HistoryListPage = lazy(() => import("@/pages/History/HistoryListPage"));

// Detail Pages
const HeritageDetailPage = lazy(() => import("@/pages/Heritage/HeritageDetailPage"));
const ArtifactDetailPage = lazy(() => import("@/pages/Artifact/ArtifactDetailPage"));
const HistoryDetailPage = lazy(() => import("@/pages/History/HistoryDetailPage"));
const ExhibitionBrowsePage = lazy(() => import("@/pages/Exhibition/ExhibitionBrowsePage"));
const PublicExhibitionDetailPage = lazy(() => import("@/pages/Exhibition/ExhibitionDetailPage"));

// Profile Pages
// const Profile = lazy(() => import("@/pages/Profile/Profile"));
// const LibraryPage = lazy(() => import("@/pages/Profile/Library/LibraryPage"));
// const FavoritesPage = lazy(() => import("@/pages/Profile/FavoritesPage"));
// const CollectionDetailPage = lazy(() => import("@/pages/Profile/Collections/CollectionDetailPage"));
// const NotificationsPage = lazy(() => import("@/pages/Notifications"));
// const ReviewsPage = lazy(() => import("@/pages/Profile/ReviewsPage"));

const NotFound = lazy(() => import("@/pages/NotFound"));
const Support = lazy(() => import("@/pages/Support"));
const Poster = lazy(() => import("@/pages/Poster"));
const PosterOnlyPage = lazy(() => import("@/pages/PosterOnly"));
const Poster4x5 = lazy(() => import("@/pages/Poster4x5"));
const PosterOnly4x5Page = lazy(() => import("@/pages/PosterOnly4x5"));
const StoryLanding = lazy(() => import("@/pages/StoryLanding"));

// Admin and Researcher Pages removed for static web

// Game Pages
const ChaptersPage = lazy(() => import("@/pages/Game/ChaptersPage"));
const LevelsPage = lazy(() => import("@/pages/Game/LevelsPage"));
const GamePlayPage = lazy(() => import("@/pages/Game/GamePlayPage"));
const MuseumPage = lazy(() => import("@/pages/Game/MuseumPage"));
const PlayerLeaderboardPage = lazy(() => import("@/pages/Game/LeaderboardPage"));
const QuestsPage = lazy(() => import("@/pages/Game/QuestsPage"));
const ShopPage = lazy(() => import("@/pages/Game/ShopPage"));
const LearningPathPage = lazy(() => import("@/pages/Game/LearningPathPage"));
const GameDashboard = lazy(() => import("@/pages/Game/DashboardPage"));
const MapPage = lazy(() => import("@/pages/Map"));
const ScanPage = lazy(() => import("@/pages/Game/ScanPage"));
const WelfarePage = lazy(() => import("@/pages/Game/WelfarePage"));

// Wrapper component for Suspense
const LazyLoadWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense fallback={<Loading fullScreen />}>{children}</Suspense>
);

const routes: RouteObject[] = [
  // ============ AUTH ROUTES ============
  {
    path: "/login",
    element: (
      <LazyLoadWrapper>
        <AuthLayout />
      </LazyLoadWrapper>
    ),
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },

  // ============ STANDALONE ROUTES ============
  {
    path: "/poster-only",
    element: (
      <LazyLoadWrapper>
        <PosterOnlyPage />
      </LazyLoadWrapper>
    ),
  },
  {
    path: "/poster-4x5-only",
    element: (
      <LazyLoadWrapper>
        <PosterOnly4x5Page />
      </LazyLoadWrapper>
    ),
  },
  {
    path: "/story/:id",
    element: (
      <LazyLoadWrapper>
        <StoryLanding />
      </LazyLoadWrapper>
    ),
  },

  // ============ PUBLIC ROUTES ============
  {
    path: "/",
    element: (
      <LazyLoadWrapper>
        <MainLayout />
      </LazyLoadWrapper>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "heritage-sites",
        children: [
          {
            index: true,
            element: <HeritageBrowsePage />,
          },
          {
            path: ":id",
            element: <HeritageDetailPage />,
          },
        ],
      },
      {
        path: "artifacts",
        children: [
          {
            path: "browse", // Explicit browse path if needed, or index
            element: <ArtifactBrowsePage />,
          },
          {
            index: true,
            element: <ArtifactBrowsePage />, // Default to browse
          },
          {
            path: ":id",
            element: <ArtifactDetailPage />,
          },
        ],
      },
      {
        path: "history",
        children: [
          {
            index: true,
            element: <HistoryListPage />,
          },
          {
            path: ":id",
            element: <HistoryDetailPage />,
          },
        ],
      },
      {
        path: "exhibitions",
        children: [
          {
            index: true,
            element: <ExhibitionBrowsePage />,
          },
          {
            path: ":id",
            element: <PublicExhibitionDetailPage />,
          },
        ],
      },
      {
        path: "support",
        element: <Support />,
      },
      {
        path: "poster",
        element: <Poster />,
      },
      {
        path: "poster-4x5",
        element: <Poster4x5 />,
      },
      {
        path: "map",
        element: <MapPage />,
      },
    ],
  },

  // ============ CUSTOMER/GAME ROUTES ============
  {
    path: "/game",
    element: (
      <RoleGuard allowedRoles={["customer", "admin", "researcher"]} redirectTo="/">
        <LazyLoadWrapper>
          <CustomerLayout />
        </LazyLoadWrapper>
      </RoleGuard>
    ),
    children: [
      {
        path: "dashboard",
        element: <GameDashboard />,
      },
      {
        index: true,
        element: <GameDashboard />, // Keep index as dashboard for convenience, or redirect? User wants explicit path.
        // Let's keep both or just redirect. For now, rendering component at index is fine, but menu should point to /dashboard.
      },
      {
        path: "chapters",
        element: <ChaptersPage />,
      },
      {
        path: "scan",
        element: <ScanPage />,
      },
      {
        path: "chapters/:chapterId/levels",
        element: <LevelsPage />,
      },
      {
        path: "play/:levelId",
        element: <GamePlayPage />,
      },
      {
        path: "museum",
        element: <MuseumPage />,
      },
      {
        path: "leaderboard",
        element: <PlayerLeaderboardPage />,
      },
      {
        path: "shop",
        element: <ShopPage />,
      },
      {
        path: "quests",
        element: <QuestsPage />,
      },
      {
        path: "learning",
        element: (
          <LazyLoadWrapper>
            <LearningPathPage />
          </LazyLoadWrapper>
        ),
      },
      {
        path: "learning/:id",
        element: (
          <LazyLoadWrapper>
            <LearningPathPage />
          </LazyLoadWrapper>
        ),
      },
      {
        path: "welfare",
        element: <WelfarePage />,
      },
      {
        path: "map",
        element: <MapPage />,
      },
    ],
  },



  // ============ 404 ============
  {
    path: "*",
    element: (
      <LazyLoadWrapper>
        <NotFound />
      </LazyLoadWrapper>
    ),
  },
];

export default routes;
