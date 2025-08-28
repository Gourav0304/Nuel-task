interface KpiCardProps {
  label: string;
  value: number | string;
}

export default function KpiCard({ label, value }: KpiCardProps) {
  const change = Math.floor(Math.random() * 21) - 10;
  const changeColor = change >= 0 ? 'text-green-400' : 'text-red-400';
  const changeSymbol = change >= 0 ? '▲' : '▼';

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg cursor-pointer transition-transform transform hover:scale-105">
      <div className="text-gray-400">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className={`mt-2 text-sm font-medium ${changeColor}`}>
        {changeSymbol} {Math.abs(change)}%
      </div>
    </div>
  );
}
