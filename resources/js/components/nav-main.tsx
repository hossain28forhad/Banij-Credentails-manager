import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

export function NavMain({ items }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                Main Menu
            </SidebarGroupLabel>

            <SidebarMenu className="gap-1.5">
                {items.map((item) => {
                    const active = isCurrentUrl(item.href);

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={active}
                                tooltip={{ children: item.title }}
                                className={`relative h-11 rounded-xl px-3 transition-all duration-200 ${
                                    active
                                        ? '!bg-orange-600 !text-white shadow-md shadow-orange-200/70 hover:!bg-orange-700 dark:shadow-none'
                                        : 'text-slate-600 hover:bg-orange-50 hover:text-orange-700 dark:text-sidebar-foreground dark:hover:bg-orange-500/10 dark:hover:text-orange-400'
                                }`}
                            >
                                <Link
                                    href={item.href}
                                    prefetch
                                    className="flex items-center gap-3"
                                >
                                    {item.icon && (
                                        <item.icon
                                            className={`size-[18px] shrink-0 ${
                                                active
                                                    ? 'text-white'
                                                    : 'text-slate-500 dark:text-sidebar-foreground'
                                            }`}
                                        />
                                    )}

                                    <span className="truncate text-[13px] font-medium">
                                        {item.title}
                                    </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
