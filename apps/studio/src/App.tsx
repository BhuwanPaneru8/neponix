import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { createBrowserRouter, createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { SignInPage } from "./auth/SignInPage.js";
import { ConfirmProvider, ToastProvider } from "./components/feedback.js";
import { Layout } from "./components/Layout.js";
import { AccountPage } from "./pages/AccountPage.js";
import { CurriculumPage } from "./pages/CurriculumPage.js";
import { ExamsPage } from "./pages/ExamsPage.js";
import { HomePage } from "./pages/HomePage.js";
import { ImportPage } from "./pages/ImportPage.js";
import { ItemPage } from "./pages/ItemPage.js";
import { ItemsPage } from "./pages/ItemsPage.js";
import { MediaPage } from "./pages/MediaPage.js";
import { ReportsPage } from "./pages/ReportsPage.js";
import { ReviewQueuePage } from "./pages/ReviewQueuePage.js";

export const routes = [
  { path: "/sign-in", element: <SignInPage /> },
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/content", element: <ItemsPage /> },
      { path: "/items/:id", element: <ItemPage /> },
      { path: "/review", element: <ReviewQueuePage /> },
      { path: "/import", element: <ImportPage /> },
      { path: "/media", element: <MediaPage /> },
      { path: "/curriculum", element: <CurriculumPage /> },
      { path: "/exams", element: <ExamsPage /> },
      { path: "/reports", element: <ReportsPage /> },
      { path: "/account", element: <AccountPage /> },
    ],
  },
];

/** App root. Tests pass `initialPath` to use an in-memory router. */
export function App({ initialPath }: { initialPath?: string }) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } } }),
  );
  const [router] = useState(() =>
    initialPath ? createMemoryRouter(routes, { initialEntries: [initialPath] }) : createBrowserRouter(routes),
  );
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <ConfirmProvider>
          <RouterProvider router={router} />
        </ConfirmProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}
