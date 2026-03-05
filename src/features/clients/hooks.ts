import { useQuery, useMutation } from '@apollo/client';
import { GET_CLIENTS, CREATE_CLIENT, UPDATE_CLIENT, REMOVE_CLIENT } from './graphql';

export const useClients = () => {
    const { data, loading, error, refetch } = useQuery(GET_CLIENTS);

    const [createClient] = useMutation(CREATE_CLIENT, {
        onCompleted: () => refetch(),
    });

    const [updateClient] = useMutation(UPDATE_CLIENT, {
        onCompleted: () => refetch(),
    });

    const [removeClient] = useMutation(REMOVE_CLIENT, {
        onCompleted: () => refetch(),
    });

    return {
        clients: data?.clients || [],
        loading,
        error,
        createClient,
        updateClient,
        removeClient,
    };
};
