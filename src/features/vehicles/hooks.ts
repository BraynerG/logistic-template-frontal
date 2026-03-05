import { useQuery, useMutation } from '@apollo/client';
import { GET_VEHICLES, CREATE_VEHICLE, UPDATE_VEHICLE, REMOVE_VEHICLE } from './graphql';

export const useVehicles = () => {
    const { data, loading, error, refetch } = useQuery(GET_VEHICLES);

    const [createVehicle] = useMutation(CREATE_VEHICLE, {
        onCompleted: () => refetch(),
    });

    const [updateVehicle] = useMutation(UPDATE_VEHICLE, {
        onCompleted: () => refetch(),
    });

    const [removeVehicle] = useMutation(REMOVE_VEHICLE, {
        onCompleted: () => refetch(),
    });

    return {
        vehicles: data?.vehicles || [],
        loading,
        error,
        createVehicle,
        updateVehicle,
        removeVehicle,
    };
};
