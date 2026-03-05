import { useQuery, useMutation } from '@apollo/client';
import { GET_DRIVERS, CREATE_DRIVER, UPDATE_DRIVER, REMOVE_DRIVER } from './graphql';

export const useDrivers = () => {
    const { data, loading, error, refetch } = useQuery(GET_DRIVERS);

    const [createDriver] = useMutation(CREATE_DRIVER, {
        onCompleted: () => refetch(),
    });

    const [updateDriver] = useMutation(UPDATE_DRIVER, {
        onCompleted: () => refetch(),
    });

    const [removeDriver] = useMutation(REMOVE_DRIVER, {
        onCompleted: () => refetch(),
    });

    return {
        drivers: data?.drivers || [],
        loading,
        error,
        createDriver,
        updateDriver,
        removeDriver,
    };
};
