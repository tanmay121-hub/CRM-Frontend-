import api from "../axios";

export const createEmployee = async (employeeData) => {
  try {
    const response = await api.post("/admin/employees", employeeData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
