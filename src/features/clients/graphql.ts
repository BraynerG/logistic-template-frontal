import { gql } from '@apollo/client';

export const GET_CLIENTS = gql`
  query GetClients {
    clients {
      id
      name
      taxId
      contactEmail
      contactPhone
      isActive
    }
  }
`;

export const CREATE_CLIENT = gql`
  mutation CreateClient($createClientInput: CreateClientInput!) {
    createClient(createClientInput: $createClientInput) {
      id
      name
    }
  }
`;

export const UPDATE_CLIENT = gql`
  mutation UpdateClient($updateClientInput: UpdateClientInput!) {
    updateClient(updateClientInput: $updateClientInput) {
      id
      name
    }
  }
`;

export const REMOVE_CLIENT = gql`
  mutation RemoveClient($id: Int!) {
    removeClient(id: $id) {
      id
    }
  }
`;
