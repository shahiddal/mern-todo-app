import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateTask = () => {
  const [taskdata, setTaskData] = useState({
    title: "",
    description: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    getTask();
  }, [id]); // 👈 id dependency array me daalna safe hota hai

  const getTask = async () => {
    try {
      let res = await fetch(`http://localhost:3200/tasks`, {
        method: "GET",
        credentials: "include", // 👈 Cookies bhejkar auth bypass karne ke liye added
      });
      res = await res.json();

      if (res.success && res.result) {
        // Saare tasks me se us specific id wale task ko dhoodhna
        const task = res.result.find((item) => item._id === id);
        if (task) {
          setTaskData({
            title: task.title,
            description: task.description,
          });
        } else {
          alert("Task not found");
          navigate("/link");
        }
      }
    } catch (err) {
      console.error("Error fetching task:", err);
    }
  };

  /* update task */
  const handleUpdateTask = async () => {
    if (!taskdata.title || !taskdata.description) {
      alert("Please fill all fields");
      return;
    }

    try {
      let result = await fetch(`http://localhost:3200/update/${id}`, {
        method: "PUT",
        body: JSON.stringify(taskdata),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 👈 Cookies send karne ke liye added
      });

      result = await result.json();

      if (result.success) {
        alert("Task updated successfully!");
        navigate("/link");
      } else {
        alert(result.message || "Update failed");
      }
    } catch (err) {
      console.error("Error updating task:", err);
      alert("Something went wrong while updating");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-3 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-5 text-center text-gray-800 dark:text-white">
          Update Task
        </h1>

        {/* Title Input */}
        <input
          type="text"
          value={taskdata.title}
          placeholder="Task Title"
          onChange={(e) => setTaskData({ ...taskdata, title: e.target.value })}
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700
            text-black dark:text-white rounded-lg p-3 w-full mb-4 outline-none focus:ring-2
            focus:ring-blue-400 transition"
        />

        {/* Description Input */}
        <textarea
          rows="4"
          value={taskdata.description}
          placeholder="Task Description"
          onChange={(e) =>
            setTaskData({ ...taskdata, description: e.target.value })
          }
          className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 
            text-black dark:text-white rounded-lg p-3 w-full mb-4 outline-none focus:ring-2 
            focus:ring-blue-400 transition"
        />

        {/* Update Button */}
        <button
          onClick={handleUpdateTask}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-3 rounded-lg w-full font-medium cursor-pointer"
        >
          Update Task
        </button>
      </div>
    </div>
  );
};

export default UpdateTask;
