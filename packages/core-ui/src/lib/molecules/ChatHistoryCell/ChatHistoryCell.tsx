// packages/core-ui/src/lib/molecules/ChatHistoryCell/ChatHistoryCell.tsx

'use client';

import { Button } from '../../atoms';

type ChatHistoryCellProps = {
    label: string; 
    onClick: () => void;
    isActive: boolean;
};

function ChatHistoryCell({ label, onClick, isActive }: ChatHistoryCellProps) {
    
    const activeClass = 'bg-brand text-text-base font-semibold';
    
    const nonActiveClass = 'text-text-muted hover:bg-brand/10'; 
    
    const finalClasses = isActive 
        ? activeClass
        : nonActiveClass;

    return (
        <Button
            onClick={onClick}
            className={`
                flex items-center 
                justify-start 
                w-full h-10 py-3 mb-1 
                text-left text-sm
                transition-colors duration-200
                
                !rounded-none 
                !bg-transparent !hover:bg-transparent !text-text-base 
                
                ${finalClasses}
            `}
        >
            <span className="truncate">{label}</span>
        </Button>
    );
}

export { ChatHistoryCell };