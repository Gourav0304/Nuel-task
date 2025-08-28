import { useState } from 'react';
import { useQuery } from '@apollo/client';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import KpiCard from '../components/KpiCard';
import LineChart from '../components/LineChart';
import PieChart from '../components/Piechart';
import ProductsTable from '../components/ProductsTable';
import { type Product } from '../Types';
import {
  GET_PRODUCTS,
  lineOptions,
  pieOptions,
  getLineData,
  getPieData,
  PERIOD_OPTIONS,
} from '../utils/constants';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface GetProductsData {
  products: Product[];
}

export default function Dashboard() {
  const [period, setPeriod] = useState<'7' | '15' | '30'>('7');
  const { data, loading, error } = useQuery<GetProductsData>(GET_PRODUCTS);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-300">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        Error loading data
      </div>
    );

  const products = data?.products || [];

  const filteredProducts = products
    .filter((product) => {
      const productDate = new Date(product.date);
      const now = new Date();
      const daysAgo = new Date();
      daysAgo.setDate(now.getDate() - Number(period));
      return productDate >= daysAgo;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalStock = filteredProducts.reduce(
    (sum, product) => sum + product.stock,
    0
  );
  const totalDemand = filteredProducts.reduce(
    (sum, product) => sum + product.demand,
    0
  );
  const fillRate = totalDemand
    ? (
        (filteredProducts.reduce(
          (sum, product) => sum + Math.min(product.stock, product.demand),
          0
        ) /
          totalDemand) *
        100
      ).toFixed(1)
    : '0';

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-gray-100">
      <div className="flex flex-col  sm:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl mb-4 sm:mb-0 font-bold">SupplySight Dashboard</h1>
        <div className="flex gap-2">
          {PERIOD_OPTIONS.map((days) => (
            <button
              key={days}
              onClick={() => setPeriod(days)}
              className={`px-3 py-1 rounded ${
                period === days
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Last {days} Days
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <KpiCard label={`Total Stock (${period}d)`} value={totalStock} />
        <KpiCard label={`Total Demand (${period}d)`} value={totalDemand} />
        <KpiCard label={`Fill Rate (${period}d)`} value={`${fillRate}%`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <LineChart data={getLineData(filteredProducts)} options={lineOptions} />
        <PieChart data={getPieData(filteredProducts)} options={pieOptions} />
      </div>

      <ProductsTable products={filteredProducts} />
    </div>
  );
}
