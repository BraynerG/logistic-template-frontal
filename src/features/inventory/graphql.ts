import { gql } from '@apollo/client';

export const GET_INVENTORY = gql`
  query GetInventory {
    inventory {
      id
      itemId
      item {
        id
        name
        sku
      }
      locationId
      location {
        id
        name
      }
      quantity
      updatedAt
    }
  }
`;
