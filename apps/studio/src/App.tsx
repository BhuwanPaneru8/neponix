import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { createBrowserRouter, createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { SignInPage } from "./auth/SignInPage.js";
import { ConfirmProvider, ToastProvider } from "./components/feedback.js";
import { Layout } from "./components/Layout.js";
import { AccountPage } from "./pages/AccountPage.js";
import { AuditLogPage } from "./pages/AuditLogPage.js";
import { ClassroomsPage } from "./pages/ClassroomsPage.js";
import { CurriculumPage } from "./pages/CurriculumPage.js";
import { ExamsPage } from "./pages/ExamsPage.js";
import { HomePage } from "./pages/HomePage.js";
import { ImportPage } from "./pages/ImportPage.js";
import { ItemPage } from "./pages/ItemPage.js";
import { ItemsPage } from "./pages/ItemsPage.js";
import { LearnersPage } from "./pages/LearnersPage.js";
import { MediaPage } from "./pages/MediaPage.js";
import { MistakeReportsPage } from "./pages/MistakeReportsPage.js";
import { MocksPage } from "./pages/MocksPage.js";
import { NotFoundPage, RouteErrorPage } from "./pages/NotFoundPage.js";
import { ReportsPage } from "./pages/ReportsPage.js";
import { ReviewQueuePage } from "./pages/ReviewQueuePage.js";
import { StaffPage } from "./pages/StaffPage.js";
import { SystemOpsPage } from "./pages/SystemOpsPage.js";

export const routes = [
  { path: "/sign-in", element: <SignInPage /> },
  {
    element: <Layout />,
    errorElement: <RouteErrorPage />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/content", element: <ItemsPage /> },
      { path: "/items/:id", element: <ItemPage /> },
      { path: "/review", element: <ReviewQueuePage /> },
      { path: "/import", element: <ImportPage /> },
      { path: "/media", element: <MediaPage /> },
      { path: "/curriculum", element: <CurriculumPage /> },
      { path: "/exams", element: <ExamsPage /> },
      { path: "/mocks", element: <MocksPage /> },
      { path: "/mistakes", element: <MistakeReportsPage /> },
      { path: "/staff", element: <StaffPage /> },
      { path: "/learners", element: <LearnersPage /> },
      { path: "/classrooms", element: <ClassroomsPage /> },
      { path: "/reports", element: <ReportsPage /> },
      { path: "/audit", element: <AuditLogPage /> },
      { path: "/system", element: <SystemOpsPage /> },
      { path: "/account", element: <AccountPage /> },
      { path: "*", element: <NotFoundPage /> },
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
