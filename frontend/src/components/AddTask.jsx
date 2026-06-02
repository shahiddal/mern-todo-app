import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddTask = () => {
  const [taskdata, setTaskData] = useState({
    title: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleAddTask = async () => {
    if (!taskdata.title || !taskdata.description) {
      alert("Please fill all fields");
      return;
    }

    let result = await fetch("http://localhost:3200/add-task", {
      method: "POST",
      body: JSON.stringify(taskdata),
      headers: {
        "Content-Type": "application/json",
      },
    });

    result = await result.json();

    if (result.success) {
      navigate("/link");
    } else {
      alert("Failed to add task");
    }
  };

  return (
    <div
      className="min-h-[85vh] flex items-center justify-center bg-gray-50
     dark:bg-gray-900 px-3 transition-colors duration-300"
    >
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 w-full max-w-md">
        {/* title */}
        <h1 className="text-2xl font-bold mb-5 text-center text-gray-800 dark:text-white">
          Add New Task
        </h1>

        {/* title input */}
        <input
          type="text"
          placeholder="Enter task title..."
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700
            text-black dark:text-white rounded-lg p-3 w-full mb-4 outline-none focus:ring-2
            focus:ring-blue-400 transition"
          onChange={(e) => setTaskData({ ...taskdata, title: e.target.value })}
        />

        {/* description */}
        <textarea
          rows="4"
          placeholder="Enter task description..."
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3 w-full mb-4 outline-none focus:ring-2 focus:ring-blue-400 transition"
          onChange={(e) =>
            setTaskData({ ...taskdata, description: e.target.value })
          }
        />

        {/* add task button */}
        <button
          onClick={handleAddTask}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-3 rounded-lg w-full font-medium"
        >
          Add Task
        </button>
      </div>
    </div>
  );
};

export default AddTask;
