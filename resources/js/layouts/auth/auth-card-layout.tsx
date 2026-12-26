import type { PropsWithChildren } from 'react';
import { Card, CardContent } from '@/components/ui/card';

export default function AuthCardLayout({
    children,
}: PropsWithChildren<{
    name?: string;
    title?: string;
    description?: string;
}>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-[#fffaf6] p-6 md:p-10">
            <div className="w-full max-w-md">
                <Card className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-xl shadow-orange-100/50">
                    <CardContent className="px-7 py-9 sm:px-10 sm:py-10">
                        {children}
                    </CardContent>
                </Card>

                <p className="mt-6 text-center text-xs text-slate-400">
                    Secure Client Credential Management
                </p>
            </div>
        </div>
    );
}
