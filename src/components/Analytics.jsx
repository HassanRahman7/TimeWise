// components/Analytics.jsx
import StatTable from "./StatTable";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatTime } from "../utils/formatTime";

const COLORS = {
  work: "#3B82F6", // Blue
  study: "#10B981", // Green
  exercise: "#FACC15", // Yellow
  break: "#8B5CF6", // Purple
  creative: "#EF4444", // Red
  others: "#9CA3AF", // Gray
};

const Analytics = ({ laps }) => {
  const totalTime = laps.reduce((sum, lap) => sum + lap.time, 0);
  const averageTime = laps.length > 0 ? totalTime / laps.length : 0;

  // Calculate total time spent per category instead of count
  const categoryData = laps.reduce((acc, lap) => {
    const cat = lap.category.toLowerCase();
    acc[cat] = (acc[cat] || 0) + lap.time;
    return acc;
  }, {});

  const pieData = Object.entries(categoryData).map(([category, time]) => ({
    name: category.charAt(0).toUpperCase() + category.slice(1),
    value: time,
    fill: COLORS[category] || "#FFFFFF",
  }));

  return (
    <div className="w-full max-w-4xl bg-white dark:bg-[#1F2937] text-gray-800 dark:text-white p-6 rounded-lg mt-10 shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Analytics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatTable value={formatTime(totalTime)} label="Total Time" />
        <StatTable value={laps.length} label="Total Laps" />
        <StatTable value={formatTime(averageTime)} label="Average Lap" />
      </div>

      <div className="bg-gray-100 dark:bg-[#111827] p-4 rounded-lg">
        {laps.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-blue-300 py-10">
            No data to display
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) =>
                  `${name} (${formatTime(value)})`
                }
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatTime(value)}
                labelFormatter={(name) => name}
              />
              <Legend verticalAlign="bottom" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default Analytics;
