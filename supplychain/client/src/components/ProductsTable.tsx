import { useState } from 'react';
import { type Product } from '../Types';
import clsx from 'clsx';
import { STATUSES, PRODUCT_TABLE_COLUMNS } from '../utils/constants';

interface ProductsTableProps {
  products: Product[];
}

export default function ProductsTable({ products }: ProductsTableProps) {
  const [search, setSearch] = useState('');
  const [warehouseFilter, setWarehouseFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const statusColor = (product: Product) =>
    product.stock > product.demand
      ? 'bg-green-600 text-white px-2 py-1 rounded-full'
      : product.stock === product.demand
      ? 'bg-yellow-500 text-white px-2 py-1 rounded-full'
      : 'bg-red-600 text-white px-2 py-1 rounded-full';

  const statusLabel = (product: Product) =>
    product.stock > product.demand
      ? 'Healthy'
      : product.stock === product.demand
      ? 'Low'
      : 'Critical';

  const warehouses = Array.from(
    new Set(products.map((product) => product.warehouse))
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = [product.name, product.sku, product.warehouse].some(
      (field) => field.toLowerCase().includes(search.toLowerCase())
    );
    const matchesWarehouse = warehouseFilter
      ? product.warehouse === warehouseFilter
      : true;
    const matchesStatus = statusFilter
      ? statusLabel(product) === statusFilter
      : true;
    return matchesSearch && matchesWarehouse && matchesStatus;
  });

  return (
    <div className="space-y-4">
      {/* Filters Panel */}
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by name, SKU or warehouse..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-3 rounded-lg bg-gray-700 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          value={warehouseFilter}
          onChange={(e) => setWarehouseFilter(e.target.value)}
          className="p-3 rounded-lg bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Warehouses</option>
          {warehouses.map((warehouse) => (
            <option key={warehouse} value={warehouse}>
              {warehouse}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-3 rounded-lg bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto bg-gray-800 rounded-lg shadow-lg">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700">
            <tr>
              {PRODUCT_TABLE_COLUMNS.map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {filteredProducts.map((product, idx) => {
              const status = statusLabel(product);
              return (
                <tr
                  key={product.id}
                  className={clsx(
                    'transition duration-200 hover:bg-gray-700',
                    idx % 2 === 0 ? 'bg-gray-800' : 'bg-gray-900'
                  )}
                >
                  <td className="px-4 py-2 font-medium">{product.name}</td>
                  <td className="px-4 py-2">{product.sku}</td>
                  <td className="px-4 py-2">{product.warehouse}</td>
                  <td className="px-4 py-2">{product.stock}</td>
                  <td className="px-4 py-2">{product.demand}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`${statusColor(
                        product
                      )} text-sm font-semibold`}
                    >
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
