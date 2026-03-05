import { useQuery, useMutation } from '@apollo/client';
import { GET_LOCATIONS, CREATE_LOCATION, UPDATE_LOCATION, REMOVE_LOCATION } from './graphql';

export const useLocations = () => {
    const { data, loading, error, refetch } = useQuery(GET_LOCATIONS);

    const [createLocation] = useMutation(CREATE_LOCATION, {
        onCompleted: () => refetch(),
    });

    const [updateLocation] = useMutation(UPDATE_LOCATION, {
        onCompleted: () => refetch(),
    });

    const [removeLocation] = useMutation(REMOVE_LOCATION, {
        onCompleted: () => refetch(),
    });

    return {
        locations: data?.locations || [],
        loading,
        error,
        createLocation,
        updateLocation,
        removeLocation,
    };
};
