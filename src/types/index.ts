export interface User {
  email: string;
  name: string;
}

export interface Memory {
  id: number;
  image: string;
  caption: string;
  date: string;
}

export interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Reason {
  id: number;
  text: string;
  emoji?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}
