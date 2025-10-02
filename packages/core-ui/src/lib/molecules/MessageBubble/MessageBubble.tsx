// packages/core-ui/src/lib/molecules/MessageBubble/MessageBubble.tsx

'use client';

type MessageBubbleProps = {
    text: string;
    isUser: boolean;
};

function MessageBubble({ text, isUser }: MessageBubbleProps) {
    const senderClasses = isUser
        ? 'bg-brand ml-auto rounded-br-none text-text-base max-w-[70%]'
        : 'bg-surface-light mr-auto rounded-tl-none text-text-base max-w-[60%]';

    return (
        <div 
            className={`
                p-3 mb-4 
                rounded-xl 
                shadow-md 
                whitespace-pre-wrap 
                break-all 
                ${senderClasses}
            `}
        >
            {text}
        </div>
    );
}

export { MessageBubble };