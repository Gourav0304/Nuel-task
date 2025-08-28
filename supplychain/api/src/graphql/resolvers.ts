import products from "../data/products";


const resolvers = {
  Query: {
    products: () => products,
    productById: (_: any, args: { id: string }) =>
      products.find((p) => p.name === args.id),
  },
};

export default resolvers;
