import { CircleAlert, SearchX } from "lucide-react";
import { Link, useRouteError } from "react-router";
import { Button, EmptyState, PageHeader } from "../components/ui.js";

/** An address Studio doesn't have, inside the normal layout so the menu is still there. */
export function NotFoundPage() {
  return (
    <div className="page">
      <PageHeader title="Page not found" />
      <EmptyState
        icon={SearchX}
        title="This address doesn't exist in Studio"
        action={
          <Link to="/" className="button button--primary">
            Go to the dashboard
          </Link>
        }
      >
        Check the link, or use the menu.
      </EmptyState>
    </div>
  );
}

/** Shown instead of a blank or developer error screen when a page fails to render. */
export function RouteErrorPage() {
  const error = useRouteError();
  const detail = error instanceof Error ? error.message : null;
  return (
    <div className="page">
      <PageHeader title="Something went wrong" />
      <EmptyState
        icon={CircleAlert}
        title="This page could not be shown"
        action={
          <Button variant="primary" onClick={() => window.location.reload()}>
            Reload
          </Button>
        }
      >
        Your saved work is safe. Reload the page; if it keeps happening, tell an owner what you were doing.
        {detail ? <span className="subtle"> ({detail})</span> : null}
      </EmptyState>
    </div>
  );
}
