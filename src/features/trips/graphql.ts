import { gql } from '@apollo/client';

export const GET_TRIPS = gql`
  query GetTrips {
    trips {
      id
      status
      estimatedDeparture
      actualArrival
      origin {
        id
        name
      }
      destination {
        id
        name
      }
      vehicle {
        id
        plate
      }
      driver {
        id
        name
      }
      items {
        id
        quantity
        item {
          name
        }
      }
    }
  }
`;

export const CREATE_TRIP = gql`
  mutation CreateTrip($createTripInput: CreateTripInput!) {
    createTrip(createTripInput: $createTripInput) {
      id
      status
    }
  }
`;

export const UPDATE_TRIP = gql`
  mutation UpdateTrip($updateTripInput: UpdateTripInput!) {
    updateTrip(updateTripInput: $updateTripInput) {
      id
      status
    }
  }
`;

export const REMOVE_TRIP = gql`
  mutation RemoveTrip($id: Int!) {
    removeTrip(id: $id) {
      id
    }
  }
`;
