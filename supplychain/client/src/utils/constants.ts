
import { gql } from '@apollo/client';
import { type Context } from 'chartjs-plugin-datalabels';
import { type ChartData, type ChartOptions } from 'chart.js';
import { type Product } from '../Types';

export const PERIOD_OPTIONS: Array<'7' | '15' | '30'> = ['7', '15', '30'];

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      name
      sku
      warehouse
      stock
      demand
      date
    }
  }
`;



export const lineOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false, labels: { color: '#f3f4f6' } },
    title: {
      display: true,
      text: 'Stock vs Demand',
      color: '#f3f4f6',
      font: { size: 18 },
    },
  },
  scales: {
    x: { ticks: { color: '#f3f4f6' } },
    y: { ticks: { color: '#f3f4f6' } },
  },
};

export const pieOptions: ChartOptions<'pie'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: {
      display: true,
      text: 'Stock Distribution',
      color: 'white',
      font: { size: 18, weight: 'bold' },
      padding: { top: 10, bottom: 20 },
    },
    tooltip: { enabled: true },
    datalabels: {
      color: '#fff',
      font: { weight: 'bold', size: 14 },
      formatter: (value: unknown, ctx: Context): string => {
        const dataset = ctx.chart.data.datasets[0].data as number[];
        const numValue = typeof value === 'number' ? value : Number(value);
        const total = dataset.reduce((acc, val) => acc + val, 0);
        return ((numValue / total) * 100).toFixed(0) + '%';
      },
    },
  },
  animation: {
    duration: 1200,
    easing: 'easeOutBounce',
  },
};


export const pieColors = [
  '#1d4ed8',
  '#3b82f6',
  '#38bdf8',
  '#60a5fa',
  '#facc15',
  '#f59e0b',
  '#ef4444',
];


export const getLineData = (products: Product[]): ChartData<'line'> => ({
  labels: products.map((p) => p.name),
  datasets: [
    {
      label: 'Stock',
      data: products.map((p) => p.stock),
      borderColor: '#10b981',
      backgroundColor: 'rgba(16,185,129,0.2)',
      tension: 0.3,
    },
    {
      label: 'Demand',
      data: products.map((p) => p.demand),
      borderColor: '#f87171',
      backgroundColor: 'rgba(248,113,113,0.2)',
      tension: 0.3,
    },
  ],
});

export const getPieData = (products: Product[]): ChartData<'pie'> => ({
  labels: products.map((p) => p.name),
  datasets: [
    {
      label: 'Stock Distribution',
      data: products.map((p) => p.stock),
      backgroundColor: pieColors,
      borderColor: '#fff',
      borderWidth: 2,
      hoverOffset: 15,
    },
  ],
});

export const STATUSES = ['Healthy', 'Low', 'Critical'];

export const PRODUCT_TABLE_COLUMNS = [
  'Product',
  'SKU',
  'Warehouse',
  'Stock',
  'Demand',
  'Status',
];
