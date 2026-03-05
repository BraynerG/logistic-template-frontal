import { useQuery, useMutation } from '@apollo/client';
import { GET_TRIPS, CREATE_TRIP, UPDATE_TRIP, REMOVE_TRIP } from './graphql';

export const useTrips = () => {
    const { data, loading, error, refetch } = useQuery(GET_TRIPS);

    const [createTrip] = useMutation(CREATE_TRIP, {
        onCompleted: () => refetch(),
    });

    const [updateTrip] = useMutation(UPDATE_TRIP, {
        onCompleted: () => refetch(),
    });

    const [removeTrip] = useMutation(REMOVE_TRIP, {
        onCompleted: () => refetch(),
    });

    return {
        trips: data?.trips || [],
        loading,
        error,
        createTrip,
        updateTrip,
        removeTrip,
    };
};
