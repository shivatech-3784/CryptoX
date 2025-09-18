import React from 'react';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../../../services/userService';
import { logout } from '../../../store/authSlice';
import { useNavigate } from 'react-router-dom';

function LogoutBtn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      // Call your backend logout route
      await logoutUser();

      // Clear Redux state
      dispatch(logout());

      // Optionally redirect to login
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <button
      className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
      onClick={logoutHandler}
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
