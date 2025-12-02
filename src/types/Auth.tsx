export type User = { id?: number; name: string; password: string } | null;
export type isLoggedIn = boolean;

export type AuthContextType = {
  user: User | null;
  isLoggedIn: boolean;
  error: string;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
};
