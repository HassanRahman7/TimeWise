// components/LapHistory.jsx
import Button from "./Button";
import { formatTime } from "../utils/formatTime";
import { Pencil, Trash2 } from "lucide-react";

const getCategoryColor = (category) => {
  switch (category.toLowerCase()) {
    case "work":
      return "bg-blue-500";
    case "study":
      return "bg-green-500";
    case "exercise":
      return "bg-yellow-500";
    case "break":
      return "bg-purple-500";
    case "creative":
      return "bg-red-500";
    case "others":
    case "other":
      return "bg-gray-500";
    default:
      return "bg-white text-black";
  }
};

const LapHistory = ({ laps, onClear, onEditLap, onDeleteLap }) => {
  return (
    <div className="w-full max-w-3xl mt-10 bg-white dark:bg-[#1F2937] p-6 rounded-lg shadow text-gray-800 dark:text-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Lap History</h2>
        <Button label="Clear All" onClick={onClear} variant="danger" disabled={laps.length === 0} />
      </div>

      {laps.length === 0 ? (
        <p className="text-center italic text-gray-300">
          No laps recorded yet. Start the timer and add your first lap!
        </p>
      ) : (
        <ul className="space-y-3">
          {laps.map((lap, index) => (
            <li
              key={index}
              className="bg-gray-100 dark:bg-[#374151] rounded px-4 py-3 flex justify-between items-center"
            >
              <div>
                <div className="text-sm text-blue-400 font-semibold">#{index + 1}</div>
                <div className="text-lg font-bold">{lap.task}</div>
                <span
                  className={`inline-block text-xs mt-1 px-2 py-0.5 rounded-full ${getCategoryColor(
                    lap.category
                  )}`}
                >
                  {lap.category}
                </span>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-sm font-mono text-right">
                  <div>{formatTime(lap.time)}</div>
                </div>

                <button onClick={() => onEditLap(index)} className="hover:text-yellow-400">
                  <Pencil size={18} />
                </button>
                <button onClick={() => onDeleteLap(index)} className="hover:text-red-500">
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LapHistory;
