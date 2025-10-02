// packages/core-ui/src/lib/molecules/NewChatButton/NewChatButton.tsx

'use client';

import { PlusIcon } from '@heroicons/react/24/solid';
import { Button, Icon } from '../../atoms'; 

type NewChatButtonProps = {
    onClick: () => void;
    isActive?: boolean;
};

function NewChatButton({ onClick, isActive = false }: NewChatButtonProps) {
    const activeClasses = isActive 
        ? 'bg-brand shadow-glow-sm text-text-base' 
        : 'bg-surface-light hover:bg-brand active:bg-brand-active text-text-muted';

    return (
        <Button
            onClick={onClick}
            className={`
                flex items-center 
                w-full h-12 p-3 mb-2 
                font-medium 
                rounded-xl
                ${activeClasses}
            `}
        >
            <div className="flex items-center justify-center w-6 h-6 rounded-md bg-surface-dark mr-3">
                <Icon 
                    IconComponent={PlusIcon} 
                    className={isActive ? 'w-4 h-4 text-text-base' : 'w-4 h-4 text-accent'} 
                />
            </div>
            
            <span className="truncate">New Chat</span>
        </Button>
    );
}

export { NewChatButton };