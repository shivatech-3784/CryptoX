import React, { useState } from 'react';
import { updateUserDetails } from '../../services/user'; // adjust path if needed
import { toast } from 'react-toastify';
import Input from '../../components/Ui/Input';
import Button from '../../components/Ui/Button';
import { useSelector } from 'react-redux';

const UpdateProfile = () => {
  const user = useSelector((state) => state.auth.user); // assuming user is stored in auth slice

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email) {
      return toast.error("All fields are required");
    }

    try {
      const res = await updateUserDetails(form);
      toast.success(res?.data?.message || "Profile updated successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          name="fullName"
          label="Full Name"
          value={form.fullName}
          onChange={handleChange}
          required
        />
        <Input
          type="email"
          name="email"
          label="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <Button type="submit">Save Changes</Button>
      </form>
    </div>
  );
};

export default UpdateProfile;
