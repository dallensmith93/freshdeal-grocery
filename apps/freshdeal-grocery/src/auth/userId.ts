export const hashEmailToUserId = (email: string): string => {
  const normalized = email.trim().toLowerCase();
  let hash = 5381;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 33) ^ normalized.charCodeAt(i);
  }
  return `u_${(hash >>> 0).toString(36)}`;
};

export const normalizeEmail = (email: string): string => email.trim().toLowerCase();
