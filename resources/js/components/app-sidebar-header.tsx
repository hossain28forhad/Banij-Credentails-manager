import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { useAppearance } from '@/hooks/use-appearance';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Monitor, Moon, Sun } from 'lucide-react';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const { appearance, updateAppearance } = useAppearance();

    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>

            <div className="ml-auto">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            {appearance === 'light' && <Sun className="size-5" />}
                            {appearance === 'dark' && <Moon className="size-5" />}
                            {appearance === 'system' && <Monitor className="size-5" />}
                            <span className="sr-only">Change theme</span>
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                        <button
                            onClick={() => updateAppearance('light')}
                            className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-sm hover:bg-accent"
                        >
                            <Sun className="size-4" />
                            Light
                        </button>

                        <button
                            onClick={() => updateAppearance('dark')}
                            className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-sm hover:bg-accent"
                        >
                            <Moon className="size-4" />
                            Dark
                        </button>

                        <button
                            onClick={() => updateAppearance('system')}
                            className="flex w-full items-center gap-2 rounded-sm px-2 py-2 text-sm hover:bg-accent"
                        >
                            <Monitor className="size-4" />
                            System
                        </button>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
