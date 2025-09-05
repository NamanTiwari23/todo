import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import Navbar from "./Navbar";
import axios from "axios";
import { toast } from "sonner";
import { Card, CardContent } from "../ui/card";

const Home = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  const addToDoHandler = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8000/api/v1/todo/",
        { title, description },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setTodos((prev) => [...prev, response.data.todo]); // Using functional update
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/v1/todo/", {
        withCredentials: true,
      });
      if (res.data.success) {
        setTodos(res.data.todos);
      }
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white px-4 md:px-10 py-10 font-sans">
      <Navbar />

      {/* Todo Form */}
      <div className="max-w-3xl mx-auto mt-10 space-y-6">
        <h2 className="text-4xl font-bold text-center text-white">
          🚀 Manage Your Todos
        </h2>

        <div className="flex flex-col md:flex-row gap-4">
          <Input
            type="text"
            placeholder="Enter your todo title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg border border-neutral-700 bg-[#1c1c1c] text-white placeholder-gray-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <Button
            className="px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold transition shadow-lg"
            onClick={addToDoHandler}
          >
            Add Todo ✍️
          </Button>
        </div>

        <Textarea
          placeholder="Write a detailed description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-neutral-700 bg-[#1c1c1c] text-white placeholder-gray-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
      </div>

      {/* Todos Display */}
      <div className="max-w-7xl mx-auto mt-14">
        <h2 className="text-3xl font-bold mb-6 text-center">
          🗂️ Your Todo List
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {todos.map((todo) => (
            <Card
              key={todo._id}
              className="bg-[#181818] border border-neutral-800 rounded-2xl shadow-xl hover:shadow-violet-600/40 transition duration-300"
            >
              <CardContent className="p-6">
                <div className="mb-2 text-sm text-gray-500">
                  {new Date(todo.createdAt || Date.now()).toLocaleDateString()}
                </div>
                <h3 className="text-2xl font-bold text-violet-400 mb-3 border-b border-violet-700 pb-2">
                  {todo.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {todo.description || "No description provided."}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
