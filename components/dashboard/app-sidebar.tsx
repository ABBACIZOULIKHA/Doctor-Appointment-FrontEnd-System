"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Calendar,
  Home,
  Search,
  Clock,
  User,
  Star,
  Bell,
  Settings,
  LogOut,
  Wallet,
  Users,
  BarChart3,
  CheckCircle,
  ChevronUp,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { apiClient } from "@/lib/api-client";
import type { UserRole } from "@/lib/mock-data";
import logo from "../../public/icon.png";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const navigationConfig: Record<UserRole, { main: NavItem[]; secondary?: NavItem[] }> = {
  patient: {
    main: [
      { title: "Dashboard", href: "/patient", icon: Home },
      { title: "Find Doctors", href: "/patient/doctors", icon: Search },
      { title: "My Appointments", href: "/patient/appointments", icon: Calendar },
      { title: "My Reviews", href: "/patient/reviews", icon: Star },
    ],
    secondary: [
      { title: "Profile", href: "/patient/profile", icon: User },
      { title: "Notifications", href: "/patient/notifications", icon: Bell },
    ],
  },
  doctor: {
    main: [
      { title: "Dashboard", href: "/doctor", icon: Home },
      { title: "Appointments", href: "/doctor/appointments", icon: Calendar },
      { title: "Availability", href: "/doctor/availability", icon: Clock },
      { title: "Earnings", href: "/doctor/earnings", icon: Wallet },
    ],
    secondary: [
      { title: "Profile", href: "/doctor/profile", icon: User },
      { title: "Notifications", href: "/doctor/notifications", icon: Bell },
    ],
  },
  admin: {
    main: [
      { title: "Analytics", href: "/admin", icon: BarChart3 },
      { title: "Users", href: "/admin/users", icon: Users },
      { title: "Doctors", href: "/admin/doctors", icon: CheckCircle },
      { title: "Appointments", href: "/admin/appointments", icon: Calendar },
    ],
    secondary: [
      { title: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
};

const userConfig: Record<UserRole, { name: string; email: string; avatar: string }> = {
  patient: {
    name: "Ahmed Bendjama",
    email: "ahmed.bendjama@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed",
  },
  doctor: {
    name: "Dr. Amina Benali",
    email: "dr.amina.benali@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amina",
  },
  admin: {
    name: "System Administrator",
    email: "admin@docbook.dz",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
  },
};

interface AppSidebarProps {
  role: UserRole;
}

export function AppSidebar({ role }: AppSidebarProps) {
  const pathname = usePathname();
  const nav = navigationConfig[role];
  const user = userConfig[role];
  const [unreadCount, setUnreadCount] = useState(0);

  const isActive = (href: string) => {
    if (href === `/${role}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const data = await apiClient<{ count: number }>("/notifications/unread/count");
        setUnreadCount(data.count);
      } catch {
        // Silently fail
      }
    };

    fetchUnreadCount();

    // Poll every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  // Merge live unread count into secondary nav items
  const secondaryNav = nav.secondary?.map((item) => {
    if (item.title === "Notifications") {
      return { ...item, badge: unreadCount > 0 ? unreadCount : undefined };
    }
    return item;
  });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href={`/${role}`}>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg overflow-hidden">
                  <Image
                    src={logo}
                    alt="DocBook Logo"
                    width={50}
                    height={50}
                    className="object-contain"
                  />
                </div>

                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">DocBook</span>
                  <span className="text-xs text-muted-foreground capitalize">
                    {role} Portal
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.main.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                          {item.badge > 9 ? "9+" : item.badge}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {secondaryNav && (
          <SidebarGroup>
            <SidebarGroupLabel>Account</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {secondaryNav.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.href)}
                      tooltip={item.title}
                    >
                      <Link href={item.href}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                            {item.badge > 9 ? "9+" : item.badge}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="rounded-lg">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{user.name}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </span>
                  </div>
                  <ChevronUp className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="top"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuItem asChild>
                  <Link href={`/${role}/profile`}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/${role}/notifications`}>
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                    {unreadCount > 0 && (
                      <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/login" className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}