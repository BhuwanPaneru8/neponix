import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  createBrowserRouter,
  createMemoryRouter,
  Link,
  Navigate,
  Outlet,
  type RouteObject,
} from "react-router";
import { RouterProvider } from "react-router/dom";
import { Shell } from "./components/Shell.js";
import { ErrorState, NotFound, Skeleton } from "./components/ui.js";
import { api } from "./lib/api.js";
import { useAutoSync } from "./lib/auto-sync.js";
import { useT } from "./lib/i18n.js";
import { usePrefs } from "./lib/prefs.js";
import { Home } from "./pages/Home.js";
import { SubjectPage, Subjects } from "./pages/Subjects.js";

/**
 * What shows while a page's code loads. It holds a screen's height, so the footer never appears
 * and then jumps away when the page arrives (layout shift, a Core Web Vital).
 */
function RouteFallback({ lines }: { lines: number }) {
  return (
    <div className="route-fallback">
      <Skeleton lines={lines} />
    </div>
  );
}

/** Keeps `<html lang>` and explicit theme in sync across every route. */
function RootLayout() {
  const { locale } = useT();
  const { theme = "light" } = usePrefs();
  // Signed-in learners' progress syncs in the background (D-081); focus mode included.
  const session = useQuery({
    queryKey: ["auth-session"],
    queryFn: ({ signal }) => api.authSession(signal),
    staleTime: 60_000,
    retry: false,
  });
  useAutoSync(Boolean(session.data?.user));
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0c0c0e" : "#ffffff");
  }, [theme]);
  return <Outlet />;
}

/** Bilingual fallback when a lazy route chunk fails to load (e.g. offline or after a deploy). */
function RouteError() {
  const { t } = useT();
  return (
    <div className="page">
      <ErrorState onRetry={() => window.location.reload()} />
      <p className="center" style={{ marginTop: "var(--space-4)" }}>
        <Link to="/" className="button button--ghost">
          {t("goHome")}
        </Link>
      </p>
    </div>
  );
}

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      // Personalising (language, subjects) is an offer, never a gate: every page is open to
      // visitors, so lessons can be read and shared without any setup (D-067, S-01).
      {
        path: "/welcome",
        lazy: async () => ({ Component: (await import("./pages/Onboarding.js")).Onboarding }),
        hydrateFallbackElement: <RouteFallback lines={4} />,
      },
      {
        children: [
          {
            // Practice runs in focus mode, outside the tab bar.
            path: "/practice/:nodeId",
            lazy: async () => ({ Component: (await import("./pages/Practice.js")).PracticeSession }),
            hydrateFallbackElement: <RouteFallback lines={6} />,
          },
          {
            // Timed mock exam runs in focus mode, outside the tab bar.
            path: "/mocks/:id",
            lazy: async () => ({ Component: (await import("./pages/MockRunner.js")).MockRunner }),
            hydrateFallbackElement: <RouteFallback lines={6} />,
          },
          {
            element: <Shell />,
            children: [
              { path: "/", element: <Home /> },
              { path: "/subjects", element: <Subjects /> },
              {
                // Everything for one grade in one place (D-072).
                path: "/classes/:code",
                lazy: async () => ({ Component: (await import("./pages/ClassHub.js")).ClassHub }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              {
                path: "/search",
                lazy: async () => ({ Component: (await import("./pages/Search.js")).SearchPage }),
                hydrateFallbackElement: <RouteFallback lines={4} />,
              },
              {
                path: "/exams",
                lazy: async () => ({ Component: (await import("./pages/Exams.js")).Exams }),
                hydrateFallbackElement: <RouteFallback lines={4} />,
              },
              {
                path: "/gpa-calculator",
                lazy: async () => ({
                  Component: (await import("./pages/GpaCalculator.js")).GpaCalculator,
                }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                path: "/exam-calendar",
                lazy: async () => ({
                  Component: (await import("./pages/ExamCalendar.js")).ExamCalendar,
                }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                // Study guides that link into the resources (D-162).
                path: "/blog",
                lazy: async () => ({ Component: (await import("./pages/Blog.js")).BlogIndex }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                path: "/blog/:slug",
                lazy: async () => ({ Component: (await import("./pages/Blog.js")).BlogArticle }),
                hydrateFallbackElement: <RouteFallback lines={10} />,
              },
              {
                path: "/about",
                lazy: async () => ({ Component: (await import("./pages/Info.js")).About }),
                hydrateFallbackElement: <RouteFallback lines={4} />,
              },
              {
                path: "/privacy",
                lazy: async () => ({ Component: (await import("./pages/Info.js")).Privacy }),
                hydrateFallbackElement: <RouteFallback lines={4} />,
              },
              { path: "/subjects/:id", element: <SubjectPage /> },
              {
                // Everything for one chapter: topics, key points, worked examples, practice (D-075).
                path: "/chapters/:id",
                lazy: async () => ({ Component: (await import("./pages/Chapter.js")).Chapter }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              {
                // A file's own page: shareable, and found by search (D-083).
                path: "/files/:id",
                lazy: async () => ({ Component: (await import("./pages/FilePage.js")).FilePage }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                path: "/learn/:id",
                // Lessons carry the maths renderer and its fonts, so they load only when opened.
                lazy: async () => ({ Component: (await import("./pages/Topic.js")).Topic }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              // Practice, mock tests and custom tests live together under Tests (D-133).
              { path: "/practice", element: <Navigate to="/tests" replace /> },
              {
                path: "/tests",
                lazy: async () => ({ Component: (await import("./pages/Tests.js")).Tests }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              {
                path: "/tests/create",
                lazy: async () => ({ Component: (await import("./pages/CreateTest.js")).CreateTest }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              {
                path: "/paper-generator",
                lazy: async () => ({
                  Component: (await import("./pages/PaperGenerator.js")).PaperGenerator,
                }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              {
                // Every model paper by class and subject (D-133).
                path: "/model-papers",
                lazy: async () => ({ Component: (await import("./pages/ModelPapers.js")).ModelPapers }),
                hydrateFallbackElement: <RouteFallback lines={8} />,
              },
              {
                path: "/progress",
                lazy: async () => ({ Component: (await import("./pages/Progress.js")).Progress }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                // Settings are opened rarely, so they are not part of every first visit.
                path: "/me",
                lazy: async () => ({ Component: (await import("./pages/Me.js")).Me }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                // After "Continue with Google", or for anyone without a mobile number (D-131).
                path: "/account/complete",
                lazy: async () => ({ Component: (await import("./pages/Account.js")).CompleteAccount }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                path: "/account",
                lazy: async () => ({ Component: (await import("./pages/Account.js")).Account }),
                hydrateFallbackElement: <RouteFallback lines={6} />,
              },
              {
                path: "/contact",
                lazy: async () => ({ Component: (await import("./pages/Info.js")).Contact }),
                hydrateFallbackElement: <RouteFallback lines={4} />,
              },
              {
                path: "/help",
                lazy: async () => ({ Component: (await import("./pages/Me.js")).Help }),
                hydrateFallbackElement: <RouteFallback lines={4} />,
              },
              { path: "*", element: <NotFound /> },
            ],
          },
        ],
      },
    ],
  },
];

/** App root. Tests pass `initialPath` to use an in-memory router. */
export function App({ initialPath }: { initialPath?: string }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          // Weak connections: keep data longer, retry gently, and do not refetch on every focus.
          queries: { staleTime: 60_000, gcTime: 30 * 60_000, retry: 2, refetchOnWindowFocus: false },
        },
      }),
  );
  const [router] = useState(() =>
    initialPath ? createMemoryRouter(routes, { initialEntries: [initialPath] }) : createBrowserRouter(routes),
  );
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
