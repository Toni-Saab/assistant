// packages/graphql-client/src/lib/apollo-client.ts

import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/graphql'; 

const httpLink = new HttpLink({
    uri: API_URL,
});

const client = new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
    ssrMode: typeof window === 'undefined',
});

export { client };