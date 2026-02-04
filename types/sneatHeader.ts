export interface HeaderData {
  user: {
    name: string;
    role: string;
    avatar: string;
    status: 'online' | 'offline';
  };
  notifications: {
    billing: number;
  };
  github: {
    url: string;
    label: string;
  };
}
