import { gql } from '@apollo/client';

export const GET_ITEMS = gql`
  query GetItems {
    items {
      id
      name
      sku
      customAttributes
    }
  }
`;

export const CREATE_ITEM = gql`
  mutation CreateItem($createItemInput: CreateItemInput!) {
    createItem(createItemInput: $createItemInput) {
      id
      name
    }
  }
`;

export const UPDATE_ITEM = gql`
  mutation UpdateItem($updateItemInput: UpdateItemInput!) {
    updateItem(updateItemInput: $updateItemInput) {
      id
      name
    }
  }
`;

export const REMOVE_ITEM = gql`
  mutation RemoveItem($id: Int!) {
    removeItem(id: $id) {
      id
    }
  }
`;
