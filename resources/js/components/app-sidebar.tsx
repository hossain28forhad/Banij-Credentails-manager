
import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    FileSpreadsheet,
    KeyRound,
    LayoutGrid,
    ReceiptText,
    Trash2,
    Users,
    ShieldCheck,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Users Management',
        href: '/users',
        icon: Users,
    },
    {
        title: 'Master Sheet',
        href: '/master-sheets',
        icon: FileSpreadsheet,
    },
    {
        title: 'Registration & Payment',
        href: '/registration-payments',
        icon: ReceiptText,
    },
    {
        title: 'Access Info',
        href: '/access-info',
        icon: KeyRound,
    },
    {
        title: 'Activity Logs',
        href: '/activity-logs',
        icon: Activity,
    },
];

export function AppSidebar() {
    const { auth } = usePage<{
        auth: {
            roles: string[];
        };
    }>().props;

    const canAccessTrash = auth.roles.some((role) =>
        ['Super Admin', 'Developer'].includes(role),
    );

    const navItems: NavItem[] = [
        ...mainNavItems,
        ...(canAccessTrash
            ? [
                  {
                      title: 'Trash',
                      href: '/trash',
                      icon: Trash2,
                  },
              ]
            : []),
    ];

    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="border-r border-orange-100/80 bg-white dark:border-border dark:bg-sidebar"
        >
            <SidebarHeader className="border-b border-orange-100/80 p-3 dark:border-border">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="h-14 rounded-xl px-2 transition-colors hover:bg-orange-50 dark:hover:bg-orange-500/10"
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>

                <div className="flex items-center gap-2 px-3 pb-2 pt-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Workspace
                    </span>
                </div>
            </SidebarHeader>

            <SidebarContent className="gap-2 px-2 py-4">
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-orange-100/80 p-3 dark:border-border">
                <div className="mb-2 flex items-center gap-2 rounded-lg bg-orange-50/80 px-3 py-2 dark:bg-orange-500/10">
                    <ShieldCheck className="size-4 shrink-0 text-orange-600 dark:text-orange-400" />
                    <span className="truncate text-[11px] font-medium text-orange-700 dark:text-orange-300">
                        Secure Credential System
                    </span>
                </div>

                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
