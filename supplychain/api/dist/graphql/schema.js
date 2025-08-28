"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const graphql_tag_1 = require("graphql-tag");
const typeDefs = (0, graphql_tag_1.gql) `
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
exports.default = typeDefs;
