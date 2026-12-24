
import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    BookOpen,
    FileSpreadsheet,
    FolderGit2,
    KeyRound,
    LayoutGrid,
    ReceiptText,
    Trash2,
    Users,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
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

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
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
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter
                    items={footerNavItems}
                    className="mt-auto"
                />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
