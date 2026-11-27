import type { StaffMe } from "@elearning/contracts";
import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";
import { ApiError } from "../api/client.js";
import { api } from "../api/studio.js";

export const ME_KEY = ["me"] as const;

/** Loads the signed-in staff member. Resolves to null when signed out (401). */
export function useMeQuery() {
  return useQuery({
    queryKey: ME_KEY,
    queryFn: async () => {
      try {
        return await api.me();
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
    staleTime: 60_000,
    retry: false,
  });
}

export const MeContext = createContext<StaffMe | null>(null);

/** The signed-in staff member; only use inside the signed-in layout. */
export function useMe(): StaffMe {
  const me = useContext(MeContext);
  if (!me) throw new Error("useMe used outside the signed-in layout");
  return me;
}
