import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
 
  const [user, setUser] = useState({
    email: '',
    password: '',
  });

   const navigate=useNavigate();
  const changeHandler = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const loginHandler = async () => {
    try {
      const res = await axios.post(
        'http://localhost:8000/api/v1/user/login',
        user,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true,
        }
      );

      if (res.data.message === "Login successful") {
        const name = res.data["welcome back"] || "User";
        toast.success(`✅ Welcome, ${name}!`);
        navigate("/");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error(error?.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#0f0f0f] text-white">
      <div className="w-full max-w-md bg-[#1e1e1e] border border-[#333] rounded-2xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back 👋</h2>
        <p className="text-sm text-center text-gray-400 mb-6">Sign in to your account</p>

        <div className="space-y-4">
          <Input
            name="email"
            value={user.email}
            onChange={changeHandler}
            type="email"
            placeholder="Email Address"
            className="bg-[#2a2a2a] border border-[#444] text-white placeholder-gray-500"
          />
          <Input
            name="password"
            value={user.password}
            onChange={changeHandler}
            type="password"
            placeholder="Password"
            className="bg-[#2a2a2a] border border-[#444] text-white placeholder-gray-500"
          />
        </div>

        <Button
          onClick={loginHandler}
          className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-xl transition duration-300"
        >
          Login 🔐
        </Button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account?{' '}
          <span className="text-purple-400 hover:underline cursor-pointer">Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
