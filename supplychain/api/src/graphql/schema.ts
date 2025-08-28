import { gql } from 'graphql-tag';

const typeDefs = gql`
  type Product {
    name: ID! # using name as unique ID
    sku: String!
    warehouse: String!
    stock: Int!
    demand: Int!
    date: String!
  }

  type Query {
    products: [Product!]!
    productById(id: ID!): Product
  }
`;

export default typeDefs;
