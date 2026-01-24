import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import Employee from "./pages/Employee";
import EmployeeList from "./components/EmployeeList";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/employees/add"
        element={
          <ProtectedRoute>
            <Employee />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
