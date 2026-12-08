import { idFromSegment } from "@elearning/contracts/paths";
import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

/** The id in this page's address: "sets-<uuid>" and a bare "<uuid>" both work (D-137). */
export function usePageId(param = "id"): string {
  const value = useParams()[param] ?? "";
  return idFromSegment(value) ?? value;
}

/**
 * Once the page knows its readable address, the address bar shows it (keeping the query and
 * hash), without a new history entry. Old links and shared id-only links end up on one address.
 */
export function useCanonicalAddress(path: string | null | undefined) {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (!path || decodeURIComponent(location.pathname) === path) return;
    navigate(`${path}${location.search}${location.hash}`, { replace: true, state: location.state });
  }, [path, location.pathname, location.search, location.hash, location.state, navigate]);
}
