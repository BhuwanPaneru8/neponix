import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import {
  createBrowserRouter,
  createMemoryRouter,
  Navigate,
  Outlet,
  type RouteObject,
  useLocation,
} from "react-router";
import { RouterProvider } from "react-router/dom";
import { Shell } from "./components/Shell.js";
import { NotFound, Skeleton } from "./components/ui.js";
import { usePrefs } from "./lib/prefs.js";
import { Home } from "./pages/Home.js";
import { Help, Me } from "./pages/Me.js";
import { Onboarding } from "./pages/Onboarding.js";
import { SubjectPage, Subjects } from "./pages/Subjects.js";

/** First-time visitors go through onboarding; there is never a forced sign-in (S-01). */
function OnboardingGate() {
  const prefs = usePrefs();
  const { pathname } = useLocation();
  if (!prefs.onboarded && pathname !== "/help") return <Navigate to="/welcome" replace />;
  return <Outlet />;
}

export const routes: RouteObject[] = [
  { path: "/welcome", element: <Onboarding /> },
  {
    element: <OnboardingGate />,
    children: [
      {
        element: <Shell />,
        children: [
          { path: "/", element: <Home /> },
          { path: "/subjects", element: <Subjects /> },
          { path: "/subjects/:id", element: <SubjectPage /> },
          {
            path: "/learn/:id",
            // Lessons carry the maths renderer and its fonts, so they load only when opened.
            lazy: async () => ({ Component: (await import("./pages/Topic.js")).Topic }),
            hydrateFallbackElement: <Skeleton lines={8} />,
          },
          { path: "/me", element: <Me /> },
          { path: "/help", element: <Help /> },
          { path: "*", element: <NotFound /> },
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
