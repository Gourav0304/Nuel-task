"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const products_1 = __importDefault(require("../data/products"));
const resolvers = {
    Query: {
        products: () => products_1.default,
        productById: (_, args) => products_1.default.find((p) => p.name === args.id),
    },
};
exports.default = resolvers;
