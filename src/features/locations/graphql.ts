import { gql } from '@apollo/client';

export const GET_LOCATIONS = gql`
  query GetLocations {
    locations {
      id
      name
      address
      type
      clientId
      client {
        id
        name
      }
    }
  }
`;

export const CREATE_LOCATION = gql`
  mutation CreateLocation($createLocationInput: CreateLocationInput!) {
    createLocation(createLocationInput: $createLocationInput) {
      id
      name
    }
  }
`;

export const UPDATE_LOCATION = gql`
  mutation UpdateLocation($updateLocationInput: UpdateLocationInput!) {
    updateLocation(updateLocationInput: $updateLocationInput) {
      id
      name
    }
  }
`;

export const REMOVE_LOCATION = gql`
  mutation RemoveLocation($id: Int!) {
    removeLocation(id: $id) {
      id
    }
  }
`;
