import type { PropsWithChildren } from 'react';

export default function AuthSimpleLayout({
    children,
}: PropsWithChildren<{
    title?: string;
    description?: string;
}>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-[#fffaf6] p-6 md:p-10">
            <div className="w-full max-w-md">
                {children}

                <p className="mt-6 text-center text-xs text-slate-400">
                    Secure Client Credential Management
                </p>
            </div>
        </div>
    );
}
