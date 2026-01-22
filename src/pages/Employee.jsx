import React, { useEffect } from "react";
import api from "../api/axios";

const Employee = () => {
  const getEmployee = async () => {
    try {
      const { data } = await api.get("/admin/employees/getAll");
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const creatEmployees = async () => {
    try {
      const { data } = await api.post("/admin/employees");
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEmployee();
  }, []);

  return (
    <div>
      <h2>Employees</h2>
    </div>
  );
};

export default Employee;
