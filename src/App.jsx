
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./Pages/Dashboard";
import Employee from "./Pages/Employee";
import Attendance from "./Pages/Attendance";
import FingerprintTest from "./Pages/FingerprintTest";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<Employee />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/fingerprint-test" element={<FingerprintTest />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
