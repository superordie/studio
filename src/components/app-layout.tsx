'use client';

import { Home, LayoutGrid, Send, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Logo } from './icons';

const menuItems = [
  { href: '/profile', label: 'Profile', icon: Home },
  { href: '/projects', label: 'Projects', icon: LayoutGrid },
  { href: '/publish', label: 'Publish & Preview', icon: Send },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Logo />
            </Button>
            <span className="text-lg font-semibold">ResumeKeeper</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map(({ href, label, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  isActive={isClient ? pathname.startsWith(href) : false}
                  asChild
                  tooltip={{ children: label, side: 'right' }}
                >
                  <Link href={href}>
                    <Icon />
                    <span>{label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="p-2 group-data-[state=collapsed]:hidden">
            <Image
              src="https://picsum.photos/seed/aibots/400/200"
              alt="AI bots typing code at desks"
              width={400}
              height={200}
              className="rounded-lg"
              data-ai-hint="AI bots coding"
            />
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip={{ children: 'Settings', side: 'right' }}
              >
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 md:h-16 md:px-6">
          <SidebarTrigger className="flex md:hidden" />
          <div className="flex-1">
            <h1 className="text-lg font-semibold">
              {isClient
                ? menuItems.find((item) => pathname.startsWith(item.href))
                    ?.label || 'ResumeKeeper'
                : 'ResumeKeeper'}
            </h1>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
