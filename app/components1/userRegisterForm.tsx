"use client";
import React, { useState } from "react";
import "./userRegister.css";

interface User {
  id: number;
  name: string;
  email: string;
  age: string;
  address: string;
}

const UserRegisterForm = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    address: "",
  });
  const [editId, setEditId] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !formData.email.trim() ||
      !formData.address.trim() ||
      !formData.age.trim() ||
      !formData.name.trim()
    ) {
      alert("Please fill in all the fields.");
      return;
    }

    if (editId !== null) {
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === editId ? { ...user, ...formData } : user
        )
      );
      setEditId(null);
    } else {
      const newUser: User = {
        id: Date.now(),
        ...formData,
      };
      setUsers((prevUsers) => [...prevUsers, newUser]);
    }

    setFormData({
      name: "",
      email: "",
      age: "",
      address: "",
    });
  };

  const handleEdit = (user: User) => {
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age,
      address: user.address,
    });
    setEditId(user.id);
  };

  const handleDelete = (id: number) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    if (editId === id) {
      setEditId(null);
      setFormData({ name: "", email: "", age: "", address: "" });
    }
  };

  return (
    <div className="user-container">
      <div className="form-card">
        <h1 className="form-title">
          {editId !== null ? "Edit User Details" : "User Registration"}
        </h1>
        <p className="form-subtitle">
          Enter user information below to manage the directory.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="e.g. Abhay@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-row">
            <div className="input-group age-field">
              <label htmlFor="age">Age</label>
              <input
                id="age"
                type="number"
                name="age"
                min="1"
                max="120"
                placeholder="Enter Your age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div className="input-group address-field">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                type="text"
                name="address"
                placeholder="City, Country"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="submit-btn">
            {editId !== null ? "Save Changes" : "Register User"}
          </button>
        </form>
      </div>

      <div className="table-section">
        <div className="table-header-bar">
          <h2>Registered Users</h2>
          <span className="user-badge">{users.length} Total</span>
        </div>

        {users.length === 0 ? (
          <div className="empty-state">
            <p>No users registered yet. Add your first user above.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="user-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Address</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className={editId === user.id ? "editing-row" : ""}
                  >
                    <td className="font-semibold">{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                    <td>{user.address}</td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="btn-edit"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-delete"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserRegisterForm;
