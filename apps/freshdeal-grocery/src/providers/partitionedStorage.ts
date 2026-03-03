import { StateStorage } from "zustand/middleware";
import { getActiveLocalUserId, scopedStorageKey } from "../auth/sessionScope";

const BASE_KEY = "freshdeal:state";

export const partitionedStorage: StateStorage = {
  getItem: (key) => {
    const userId = getActiveLocalUserId();
    if (!userId) {
      return null;
    }
    return localStorage.getItem(scopedStorageKey(`${BASE_KEY}:${key}`, userId));
  },
  setItem: (key, value) => {
    const userId = getActiveLocalUserId();
    if (!userId) {
      return;
    }
    localStorage.setItem(scopedStorageKey(`${BASE_KEY}:${key}`, userId), value);
  },
  removeItem: (key) => {
    const userId = getActiveLocalUserId();
    if (!userId) {
      return;
    }
    localStorage.removeItem(scopedStorageKey(`${BASE_KEY}:${key}`, userId));
  }
};
