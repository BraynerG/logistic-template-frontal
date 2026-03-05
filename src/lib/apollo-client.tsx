import React from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const client = new ApolloClient({
    uri: '/graphql',
    cache: new InMemoryCache(),
});

export const ApolloProviderWrapper = ({ children }: { children: React.ReactNode }) => {
    return <ApolloProvider client={client}> {children} </ApolloProvider>;
};


export default client;
