import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const add = async (e) => {
    e.preventDefault();
    await api.post("/tasks", { title: e.target.title.value });
    e.target.reset();
    load();
  };

  const del = async (id) => {
    await api.delete(`/tasks/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <button
            onClick={() => {
              localStorage.clear();
              window.location = "/login";
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        </div>

        <form onSubmit={add} className="flex gap-2 mb-4">
          <input
            name="title"
            placeholder="New Task"
            className="flex-1 border rounded-md px-3 py-2"
          />
          <button className="bg-indigo-600 text-white px-4 rounded-md">
            Add
          </button>
        </form>

        <div className="space-y-2">
          {tasks.map((t) => (
            <div
              key={t._id}
              className="flex justify-between items-center border p-3 rounded-md"
            >
              <span>{t.title}</span>
              <button
                onClick={() => del(t._id)}
                className="text-red-500 font-bold"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
