import { lazy, Suspense } from "react";
import Loading from "@/components/Loading";

// 异步加载页面组件
const HomePage = lazy(() =>
  import("@/pages/Home").then((module) => ({
    default: module.HomePage,
  })),
);

const UserPage = lazy(() =>
  import("@/pages/User").then((module) => ({
    default: module.UserPage,
  })),
);

const VideoPlayerPage = lazy(() =>
  import("@/pages/VideoPlayer").then((module) => ({
    default: module.VideoPlayerPage,
  })),
);

export interface RouteConfig {
  path: string;
  label: string;
  element: React.ReactNode;
}

const routerConfig: RouteConfig[] = [
  {
    path: "/",
    label: "首页",
    element: (
      <Suspense fallback={<Loading />}>
        <HomePage />
      </Suspense>
    ),
  },
  {
    path: "/user",
    label: "用户管理",
    element: (
      <Suspense fallback={<Loading />}>
        <UserPage />
      </Suspense>
    ),
  },
  {
    path: "/player",
    label: "视频播放器",
    element: (
      <Suspense fallback={<Loading />}>
        <VideoPlayerPage />
      </Suspense>
    ),
  },
];

export default routerConfig;
