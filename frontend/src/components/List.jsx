import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const List = () => {
  const [listdata, setListData] = useState([]);
  const [selectedTask, setSelectedTask] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  // 1. Get List Data (Added credentials)
  const getListData = async () => {
    try {
      let res = await fetch("http://localhost:3200/tasks", {
        method: "GET",
        credentials: "include", // 👈 Cookies send karne ke liye added
      });
      res = await res.json();

      if (res.success) {
        setListData(res.result);
      } else {
        console.error("Failed to fetch tasks:", res.message);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  // 2. Delete Single Task (Added confirmation and credentials)
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return; // 👈 UX Improvement

    try {
      let res = await fetch(`http://localhost:3200/delete/${id}`, {
        method: "DELETE",
        credentials: "include", // 👈 Cookies send karne ke liye added
      });

      res = await res.json();

      if (res.success) {
        // State update taaki deleted item selection se bhi hat jaye
        setSelectedTask(selectedTask.filter((item) => item !== id));
        getListData();
      } else {
        alert(res.message || "Failed to delete task");
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const selectAll = (e) => {
    if (e.target.checked) {
      setSelectedTask(listdata.map((item) => item._id));
    } else {
      setSelectedTask([]);
    }
  };

  const selectSingleItem = (id) => {
    if (selectedTask.includes(id)) {
      setSelectedTask(selectedTask.filter((item) => item !== id));
    } else {
      setSelectedTask([id, ...selectedTask]);
    }
  };

  // 3. Delete Multiple Tasks (Added credentials)
  const deleteSelected = async () => {
    if (!selectedTask.length) {
      alert("No task selected");
      return;
    }

    if (!window.confirm("Delete selected tasks?")) return;

    try {
      let res = await fetch("http://localhost:3200/delete-multiple", {
        method: "DELETE",
        body: JSON.stringify({ ids: selectedTask }),
        headers: { "Content-Type": "application/json" },
        credentials: "include", // 👈 Cookies send karne ke liye added
      });

      res = await res.json();

      if (res.success) {
        setSelectedTask([]);
        getListData();
      } else {
        alert(res.message || "Failed to delete selected tasks");
      }
    } catch (err) {
      console.error("Bulk delete error:", err);
    }
  };

  return (
    <div className="min-h-[85vh] px-4 py-6 bg-gray-50 dark:bg-gray-900">
      {/* header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-5 gap-3">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Task List
        </h1>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {selectedTask.length} selected
          </span>

          <button
            onClick={deleteSelected}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition cursor-pointer"
          >
            Delete Selected
          </button>
        </div>
      </div>

      {/* empty state */}
      <div className="max-w-7xl mx-auto">
        {!listdata || !listdata.length ? (
          <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
            No tasks available
          </p>
        ) : (
          <div className="overflow-x-auto bg-white dark:bg-gray-800 shadow-md rounded-xl">
            <table className="w-full text-sm">
              {/* selectAll */}
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 uppercase">
                <tr>
                  <th className="p-3 text-center w-12">
                    <input
                      type="checkbox"
                      className="cursor-pointer"
                      onChange={selectAll}
                      checked={
                        listdata.length > 0 &&
                        selectedTask.length === listdata.length
                      }
                    />
                  </th>
                  <th className="p-3 text-center w-16">S.No</th>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Description</th>
                  <th className="p-3 text-center w-32">Action</th>
                </tr>
              </thead>

              {/* body */}
              <tbody>
                {listdata.map((item, index) => (
                  <tr
                    key={item._id}
                    className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        className="cursor-pointer"
                        checked={selectedTask.includes(item._id)}
                        onChange={() => selectSingleItem(item._id)}
                      />
                    </td>

                    <td className="p-3 text-center text-gray-700 dark:text-gray-300">
                      {index + 1}
                    </td>

                    <td className="p-3 font-medium text-gray-800 dark:text-white break-words max-w-[150px]">
                      {item.title}
                    </td>

                    <td className="p-3 text-gray-500 dark:text-gray-400 break-words max-w-[250px]">
                      {item.description}
                    </td>

                    <td className="p-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => deleteTask(item._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs transition cursor-pointer"
                        >
                          Delete
                        </button>

                        <Link
                          to={`/update/${item._id}`}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs transition text-center"
                        >
                          Update
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default List;
