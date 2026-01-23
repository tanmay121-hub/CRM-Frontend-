import React, { useState } from "react";
import api from "../api/axios";
import { loginBasicAuth } from "../api/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const login = async (e) => {
    e.preventDefault();
    const authHeader = "Basic " + btoa(username + ":" + password);
    try {
      const response = await api.get("/admin/employees", {
        headers: { Authorization: authHeader },
      });
      console.log(response);
      loginBasicAuth(username, password);
      navigate("/employees/add");
    } catch (error) {
      console.log(error);
      alert("Invalid Credentials");
    }
  };
  return (
    <>
      <div className="login">
        <h2>Login Page</h2>
        <form onSubmit={login}>
          <label htmlFor="">Username :</label>
          <input
            type="text"
            placeholder="Enter Username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <label htmlFor="">Password :</label>
          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
};

export default Login;
