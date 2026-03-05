import { gql } from '@apollo/client';

export const GET_VEHICLES = gql`
  query GetVehicles {
    vehicles {
      id
      plate
      type
      capacityKg
      capacityVolume
      owner
      status
    }
  }
`;

export const CREATE_VEHICLE = gql`
  mutation CreateVehicle($createVehicleInput: CreateVehicleInput!) {
    createVehicle(createVehicleInput: $createVehicleInput) {
      id
      plate
      status
    }
  }
`;

export const UPDATE_VEHICLE = gql`
  mutation UpdateVehicle($updateVehicleInput: UpdateVehicleInput!) {
    updateVehicle(updateVehicleInput: $updateVehicleInput) {
      id
      plate
      status
    }
  }
`;

export const REMOVE_VEHICLE = gql`
  mutation RemoveVehicle($id: Int!) {
    removeVehicle(id: $id) {
      id
    }
  }
`;
