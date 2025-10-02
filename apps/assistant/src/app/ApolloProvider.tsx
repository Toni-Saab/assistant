// apps/assistant/src/app/ApolloProvider.tsx

'use client';

import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { client } from '@iauti/graphql-client';

type Props = {
    children: React.ReactNode;
};

function ApolloClientProvider({ children }: Props) {
    return (
        <ApolloProvider client={client}>
            {children}
        </ApolloProvider>
    );
}

export { ApolloClientProvider };