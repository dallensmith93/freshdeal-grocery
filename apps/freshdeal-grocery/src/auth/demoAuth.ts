import { AuthAdapter, UserSession } from "./types";
import { hashEmailToUserId, normalizeEmail } from "./userId";

const DEMO_SESSION_KEY = "freshdeal:demo:session";

export class DemoAuthAdapter implements AuthAdapter {
  async getSession(): Promise<UserSession | null> {
    const raw = localStorage.getItem(DEMO_SESSION_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as UserSession;
    } catch {
      localStorage.removeItem(DEMO_SESSION_KEY);
      return null;
    }
  }

  async loginWithEmail(email: string): Promise<UserSession> {
    const normalized = normalizeEmail(email);
    const session: UserSession = {
      email: normalized,
      localUserId: hashEmailToUserId(normalized),
      mode: "demo"
    };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    return session;
  }

  async logout(): Promise<void> {
    localStorage.removeItem(DEMO_SESSION_KEY);
  }
}
