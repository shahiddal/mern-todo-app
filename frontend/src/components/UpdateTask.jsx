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
  }, []);

  const getTask = async () => {
    let res = await fetch(`http://localhost:3200/tasks`);
    res = await res.json();

    if (res.success) {
      const task = res.result.find((item) => item._id === id);
      if (task) {
        setTaskData({
          title: task.title,
          description: task.description,
        });
      }
    }
  };

  /* update task */
  const handleUpdateTask = async () => {
    if (!taskdata.title || !taskdata.description) {
      alert("Please fill all fields");
      return;
    }

    let result = await fetch(`http://localhost:3200/update/${id}`, {
      method: "PUT",
      body: JSON.stringify(taskdata),
      headers: {
        "Content-Type": "application/json",
      },
    });

    result = await result.json();

    if (result.success) {
      navigate("/link");
    } else {
      alert("Update failed");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-3">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md">
        <h1 className="text-xl font-bold mb-4 text-center text-gray-800 dark:text-white">
          Update Task
        </h1>

        <input
          type="text"
          value={taskdata.title}
          onChange={(e) => setTaskData({ ...taskdata, title: e.target.value })}
          className="border p-2 w-full mb-3 dark:bg-gray-700 dark:text-white"
        />

        <textarea
          value={taskdata.description}
          onChange={(e) =>
            setTaskData({ ...taskdata, description: e.target.value })
          }
          className="border p-2 w-full mb-3 dark:bg-gray-700 dark:text-white"
        />

        <button
          onClick={handleUpdateTask}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Update Task
        </button>
      </div>
    </div>
  );
};

export default UpdateTask;
