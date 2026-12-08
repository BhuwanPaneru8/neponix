// The interface is English only (D-130); its strings are part of the first download, so tests need no setup.
import { beforeEach } from "vitest";
import { reloadLedger } from "./lib/ledger.js";

// Each test starts from what is in (cleared) storage, never from a previous test's answers (D-138).
beforeEach(() => reloadLedger());
