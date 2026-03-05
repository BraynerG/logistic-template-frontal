import { useQuery, useMutation } from '@apollo/client';
import { GET_ITEMS, CREATE_ITEM, UPDATE_ITEM, REMOVE_ITEM } from './graphql';

export const useItems = () => {
    const { data, loading, error, refetch } = useQuery(GET_ITEMS);

    const [createItem] = useMutation(CREATE_ITEM, {
        onCompleted: () => refetch(),
    });

    const [updateItem] = useMutation(UPDATE_ITEM, {
        onCompleted: () => refetch(),
    });

    const [removeItem] = useMutation(REMOVE_ITEM, {
        onCompleted: () => refetch(),
    });

    return {
        items: data?.items || [],
        loading,
        error,
        createItem,
        updateItem,
        removeItem,
    };
};
