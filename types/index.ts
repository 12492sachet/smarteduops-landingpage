export interface SidebarItem {
  id: string
  label: string
  icon: string
  href?: string
  children?: SidebarItem[]
}

export interface AdminSidebarData {
  user: {
    name: string
    avatar: string
    status: 'online' | 'offline'
  }
  menu: SidebarItem[]
}
