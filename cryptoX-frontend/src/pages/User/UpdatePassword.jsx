import React, { useState } from 'react';
import { updatePassword } from '../../services/user'; // adjust path if needed
import { toast } from 'react-toastify';
import Input from '../../components/Ui/Input';
import Button from '../../components/Ui/Button';

const UpdatePassword = () => {
  const [form, setForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      return toast.error("New password and confirm password do not match");
    }

    try {
      const res = await updatePassword({
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });

      toast.success(res?.data?.message || "Password updated successfully");
      setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update password");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Change Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="password"
          name="oldPassword"
          label="Current Password"
          value={form.oldPassword}
          onChange={handleChange}
          required
        />
        <Input
          type="password"
          name="newPassword"
          label="New Password"
          value={form.newPassword}
          onChange={handleChange}
          required
        />
        <Input
          type="password"
          name="confirmPassword"
          label="Confirm New Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <Button type="submit">Update Password</Button>
      </form>
    </div>
  );
};

export default UpdatePassword;
