import { useQuery } from '@apollo/client';
import { GET_INVENTORY } from './graphql';

export const useInventory = () => {
    const { data, loading, error, refetch } = useQuery(GET_INVENTORY);

    return {
        inventory: data?.inventory || [],
        loading,
        error,
        refetch,
    };
};
