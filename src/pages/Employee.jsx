import React, { useState } from "react";
import { createEmployee } from "../api/createEmployee";

const Employee = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    joiningDate: "",
    status: "",
    salary: "",
    username: "",
    password: "",
    departmentId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      console.log("Submitting form data:", form);

      const response = await createEmployee(form);
      console.log("Server Response:", response);
      alert("Success! Employee Created.");
      setForm({
        name: "",
        email: "",
        phone: "",
        designation: "",
        joiningDate: "",
        status: "",
        salary: "",
        username: "",
        password: "",
        departmentId: "",
      });
    } catch (error) {
      console.error("Error creating employee:", error);

      if (error.response) {
        alert(
          `Failed: ${error.response.status} - ${error.response.data.message || "Unknown Error"}`,
        );
      } else if (error.request) {
        alert("Network Error: Could not connect to server.");
      } else {
        alert("Error: " + error.message);
      }
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h2>Create New Employee</h2>

      <form
        onSubmit={handleCreate}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        {/* Name */}
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Email */}
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Phone */}
        <div>
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Designation */}
        <div>
          <label>Designation:</label>
          <input
            type="text"
            name="designation"
            value={form.designation}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Joining Date */}
        <div>
          <label>Joining Date:</label>
          <input
            type="date"
            name="joiningDate"
            value={form.joiningDate}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Status */}
        <div>
          <label>Status:</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="">Select Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            <option value="ON_LEAVE">On Leave</option>
          </select>
        </div>

        {/* Salary */}
        <div>
          <label>Salary:</label>
          <input
            type="number"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Username */}
        <div>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            autoComplete="off"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Password */}
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* Department ID */}
        <div>
          <label>Department ID:</label>
          <input
            type="text"
            name="departmentId"
            value={form.departmentId}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px",
            marginTop: "10px",
            cursor: "pointer",
            backgroundColor: "blue",
            color: "white",
            border: "none",
          }}
        >
          Create Employee
        </button>
      </form>
    </div>
  );
};

export default Employee;
