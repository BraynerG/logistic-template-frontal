import { gql } from '@apollo/client';

export const GET_DRIVERS = gql`
  query GetDrivers {
    drivers {
      id
      name
      nationalId
      phone
      status
    }
  }
`;

export const CREATE_DRIVER = gql`
  mutation CreateDriver($createDriverInput: CreateDriverInput!) {
    createDriver(createDriverInput: $createDriverInput) {
      id
      name
      status
    }
  }
`;

export const UPDATE_DRIVER = gql`
  mutation UpdateDriver($updateDriverInput: UpdateDriverInput!) {
    updateDriver(updateDriverInput: $updateDriverInput) {
      id
      name
      status
    }
  }
`;

export const REMOVE_DRIVER = gql`
  mutation RemoveDriver($id: Int!) {
    removeDriver(id: $id) {
      id
    }
  }
`;
