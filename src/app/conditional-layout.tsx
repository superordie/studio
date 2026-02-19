'use client';

import { AppLayout } from '@/components/app-layout';
import { usePathname } from 'next/navigation';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    // The intro page is at the root. All other pages have the app layout.
    if (pathname === '/') {
        return <>{children}</>;
    }

    return <AppLayout>{children}</AppLayout>;
}
