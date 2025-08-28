import { Line } from 'react-chartjs-2';
import { type ChartData, type ChartOptions } from 'chart.js';

interface LineChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

export default function LineChart({ data, options }: LineChartProps) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow h-96">
      <Line data={data} options={options} />
    </div>
  );
}
