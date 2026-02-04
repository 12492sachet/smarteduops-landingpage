export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href?: string;
  children?: SidebarItem[];
  module?: string;
  tab?: string;
  subtab?: string;
  submodule?: string;
  pos?: string;
}

export interface SidebarData {
  user: {
    name: string;
    avatar: string;
    status: 'online' | 'offline';
  };
  menu: SidebarItem[];
}
