import api from "../axios";

export const getEmployee = (data) => api.get("/admin/employees/getAll");
