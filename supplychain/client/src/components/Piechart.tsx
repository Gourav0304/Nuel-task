import { Pie } from 'react-chartjs-2';
import { type ChartData, type ChartOptions } from 'chart.js';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

export default function PieChart({ data, options }: PieChartProps) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow h-96">
      <Pie data={data} options={options} />
    </div>
  );
}
