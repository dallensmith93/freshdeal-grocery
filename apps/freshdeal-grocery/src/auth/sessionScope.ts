let activeLocalUserId: string | null = null;

export const setActiveLocalUserId = (userId: string | null) => {
  activeLocalUserId = userId;
};

export const getActiveLocalUserId = () => activeLocalUserId;

export const scopedStorageKey = (baseKey: string, userId: string) => `${baseKey}:${userId}`;
