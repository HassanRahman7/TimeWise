// components/Input.jsx
import { useState } from "react";
import Button from "./Button";

const Input = ({ onSave, onCancel }) => {
  const [task, setTask] = useState("");
  const [category, setCategory] = useState("Work");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    onSave({ task, category });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
      <div className="bg-white dark:bg-[#1F2937] text-black dark:text-white p-6 rounded-lg w-full max-w-md shadow-lg transition-colors duration-300">
        <h2 className="text-xl font-semibold mb-4">Add Task for Lap</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Task Name</label>
            <input
              type="text"
              placeholder="What were you working on?"
              className="w-full p-2 rounded bg-gray-100 dark:bg-[#111827] text-black dark:text-white border border-gray-300 dark:border-gray-600 transition-colors duration-300"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              className="w-full p-2 rounded bg-gray-100 dark:bg-[#111827] text-black dark:text-white border border-gray-300 dark:border-gray-600 transition-colors duration-300"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>Work</option>
              <option>Study</option>
              <option>Exercise</option>
              <option>Break</option>
              <option>Creative</option>
              <option>Others</option>
            </select>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <Button label="Cancel" variant="outline" onClick={onCancel} />
            <Button label="Save Lap" variant="primary" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Input;
