import React from 'react';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner'; // ✅ Import toast

const Navbar = () => {
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/v1/user/logout", {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message); // ✅ toast on success
        navigate("/login");
      }
    } catch (error) {
      toast.error("Logout failed. Please try again."); // ✅ toast on error
      console.error(error);
    }
  };

  return (
    <header className="bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-white font-extrabold text-2xl tracking-wide">
          NAMAN'S TODO LIST 🚀🚀
        </h1>
        <Button
          onClick={logoutHandler}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-md"
        >
          Logout 🥲🥲
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
