import { AuthAdapter, RegisterInput, RegisterResult, UserSession } from "./types";
import { hashEmailToUserId, normalizeEmail } from "./userId";

const DEMO_SESSION_KEY = "freshdeal:demo:session";
const DEMO_USERS_KEY = "freshdeal:demo:users";

interface DemoUser {
  username: string;
  email: string;
  password: string;
  verified: boolean;
}

const getDemoUsers = (): Record<string, DemoUser> => {
  try {
    return JSON.parse(localStorage.getItem(DEMO_USERS_KEY) ?? "{}") as Record<string, DemoUser>;
  } catch {
    return {};
  }
};

const saveDemoUsers = (users: Record<string, DemoUser>) => {
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
};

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

  async loginWithEmail(email: string, password?: string): Promise<UserSession> {
    const normalized = normalizeEmail(email);
    const users = getDemoUsers();
    const existingUser = users[normalized];

    if (existingUser && !existingUser.verified) {
      throw new Error("Please verify your email before signing in.");
    }
    if (existingUser && existingUser.password !== password) {
      throw new Error("Invalid email or password.");
    }

    const session: UserSession = {
      email: normalized,
      localUserId: hashEmailToUserId(normalized),
      mode: "demo",
      username: existingUser?.username,
      emailVerified: existingUser?.verified ?? true
    };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    return session;
  }

  async registerWithEmailPassword(input: RegisterInput): Promise<RegisterResult> {
    const normalized = normalizeEmail(input.email);
    const users = getDemoUsers();

    users[normalized] = {
      username: input.username.trim(),
      email: normalized,
      password: input.password,
      verified: true
    };

    saveDemoUsers(users);

    return {
      session: null,
      verificationSent: true,
      message: "Demo mode: verification simulated. Your email is confirmed and ready to sign in."
    };
  }

  async logout(): Promise<void> {
    localStorage.removeItem(DEMO_SESSION_KEY);
  }
}
