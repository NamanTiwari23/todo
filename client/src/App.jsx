import { useState } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import Navbar from "@/components/pages/Navbar";
import axios from "axios";
import { toast, Toaster } from "sonner"; // ✅ Make sure to import Toaster
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/pages/home";
import Login from "./components/pages/login";

// ✅ Set up the router
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

// ✅ Main App component
function App() {
  return (
    <>
      <Toaster richColors position="top-center" /> {/* 🔔 Required for toast to work */}
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
