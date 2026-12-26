import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { User } from '@/types';

const animals = [
    '🐼', '🐝', '🐯', '🐱',
    '🦊', '🐨', '🦄', '🐰', '🐻', '🐧',
    '🦋', '🐺'
];

const colors = [
    'bg-orange-100',
    'bg-blue-100',
    'bg-purple-100',
    'bg-pink-100',
    'bg-green-100',
    'bg-yellow-100',
    'bg-cyan-100',
    'bg-rose-100',
];

function getAvatarIndex(value: string, length: number) {
    let hash = 0;

    for (let i = 0; i < value.length; i++) {
        hash = (hash * 31 + value.charCodeAt(i)) | 0;
    }

    return Math.abs(hash) % length;
}

export function UserInfo({
    user,
    showEmail = false,
}: {
    user: User;
    showEmail?: boolean;
}) {
    const animal = animals[Math.floor(Math.random() * animals.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return (
        <>
            <Avatar className="h-10 w-10 shrink-0 rounded-xl">
                <AvatarFallback
                    className={`${color} rounded-xl text-2xl`}
                >
                    {animal}
                </AvatarFallback>
            </Avatar>

            <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold text-gray-800 dark:text-gray-100">
                    {user.name}
                </span>

                {showEmail && (
                    <span className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {user.email}
                    </span>
                )}
            </div>
        </>
    );
}
