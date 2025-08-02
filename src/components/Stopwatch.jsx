// components/Stopwatch.jsx
import Analytics from "./Analytics";
import { useState, useEffect, useRef } from "react";
import Button from "./Button";
import Input from "./Input";
import LapHistory from "./LapHistory";
import { formatTime } from "../utils/formatTime";

const Stopwatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [laps, setLaps] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const handleStart = () => {
    if (!isStarted) {
      setIsRunning(true);
      setIsStarted(true);
    } else {
      setIsRunning((prev) => !prev);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsStarted(false);
    setTime(0);
    setLaps([]);
  };

  const handleAddLap = () => {
    setIsRunning(false);
    setShowInput(true);
  };

  const handleLapSave = ({ task, category }) => {
    const lastCumulative = laps.length > 0 ? laps[0].cumulative : 0;
    const lapDuration = time - lastCumulative;
    setLaps((prev) => [{ time: lapDuration, cumulative: time, task, category }, ...prev]);
    setShowInput(false);
  };

  const handleCancelLap = () => setShowInput(false);
  const handleClearLaps = () => setLaps([]);

  const handleEditLap = (index) => {
    const newName = prompt("Enter new task name:", laps[index].task);
    if (newName && newName.trim() !== "") {
      setLaps((prev) => {
        const updated = [...prev];
        updated[index].task = newName.trim();
        return updated;
      });
    }
  };

  const handleDeleteLap = (index) => {
    if (window.confirm("Are you sure you want to delete this lap?")) {
      setLaps((prev) => prev.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#111827] text-gray-800 dark:text-white transition-colors duration-300 flex flex-col items-center p-8 relative">
      {showInput && <Input onSave={handleLapSave} onCancel={handleCancelLap} />}

      <div className="w-full max-w-3xl bg-gray-100 dark:bg-[#1F2937] text-black dark:text-white p-8 rounded-lg text-center shadow">
        <h1 className="text-6xl font-mono text-blue-600 dark:text-blue-400 mb-6">{formatTime(time)}</h1>
        <div className="flex justify-center gap-4">
          <Button
            label={!isStarted ? "Start" : isRunning ? "Pause" : "Resume"}
            onClick={handleStart}
            variant="primary"
          />
          <Button label="Add Lap" onClick={handleAddLap} variant="success" disabled={!isRunning} />
          <Button label="Reset" onClick={handleReset} variant="outline" />
        </div>
      </div>

      <LapHistory
        laps={laps}
        onClear={handleClearLaps}
        onEditLap={handleEditLap}
        onDeleteLap={handleDeleteLap}
      />
      <Analytics laps={laps} />
    </div>
  );
};

export default Stopwatch;
