import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { login, logout } from "./store/authSlice";
import api from "./api"; // axios instance
import { Header, Footer } from "./components/index";
import { Outlet } from "react-router-dom";
import { getCurrentUser } from "./services/userService";
import './App.css'


function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

useEffect(() => {
  const loadUser = async () => {
    try {
      const res = await getCurrentUser();
      dispatch(login({ userData: res.data.data }));
    } catch (error) {
      // Handle only other errors, not just unauthorized
      if (error.response && error.response.status !== 401) {
        console.error("Unexpected error:", error);
      }
      // Don't dispatch logout unless needed
    } finally {
      setLoading(false); // Always end loading
    }
  };

  loadUser();
}, []);

  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null;
}


export default App
