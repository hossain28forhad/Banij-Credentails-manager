export default function AppLogo() {
    return (
        <div className="flex min-w-0 items-center gap-2">
            <img
                src="/images/logo.webp"
                alt="Banij Logo"
                className="h-9 w-auto max-w-[150px] object-contain"
            />

            <span className="truncate text-xs text-muted-foreground">
                Credential Manager
            </span>
        </div>
    );
}