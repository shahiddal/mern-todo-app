import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const List = () => {
  const [listdata, setListData] = useState([]);
  const [selectedTask, setSelectedTask] = useState([]);

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    let res = await fetch("http://localhost:3200/tasks");
    res = await res.json();

    if (res.success) {
      setListData(res.result);
    }
  };

  const deleteTask = async (id) => {
    let res = await fetch(`http://localhost:3200/delete/${id}`, {
      method: "DELETE",
    });

    res = await res.json();

    if (res.success) {
      getListData();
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

  const deleteSelected = async () => {
    if (!selectedTask.length) {
      alert("No task selected");
      return;
    }

    if (!window.confirm("Delete selected tasks?")) return;

    let res = await fetch("http://localhost:3200/delete-multiple", {
      method: "DELETE",
      body: JSON.stringify({ ids: selectedTask }),
      headers: { "Content-Type": "application/json" },
    });

    res = await res.json();

    if (res.success) {
      setSelectedTask([]);
      getListData();
    }
  };

  return (
    <div className="min-h-[85vh] px-4 py-6 bg-gray-50 dark:bg-gray-900">
      {/* header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-3">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Task List
        </h1>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {selectedTask.length} selected
          </span>

          <button
            onClick={deleteSelected}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            Delete Selected
          </button>
        </div>
      </div>

      {/* empty state */}
      {!listdata.length ? (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
          No tasks available
        </p>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-800 shadow-md rounded-xl">
          <table className="w-full text-sm">
            {/* selectAll */}
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 uppercase">
              <tr>
                <th className="p-3 text-center">
                  <input
                    type="checkbox"
                    onChange={selectAll}
                    checked={
                      listdata.length > 0 &&
                      selectedTask.length === listdata.length
                    }
                  />
                </th>
                <th className="p-3 text-center">S.No</th>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-center">Action</th>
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
                      checked={selectedTask.includes(item._id)}
                      onChange={() => selectSingleItem(item._id)}
                    />
                  </td>

                  <td className="p-3 text-center text-gray-700 dark:text-gray-300">
                    {index + 1}
                  </td>

                  <td className="p-3 font-medium text-gray-800 dark:text-white">
                    {item.title}
                  </td>

                  <td className="p-3 text-gray-500 dark:text-gray-400">
                    {item.description}
                  </td>

                  <td className="p-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => deleteTask(item._id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs transition"
                      >
                        Delete
                      </button>

                      <Link
                        to={`/update/${item._id}`}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-xs transition"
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
  );
};

export default List;
