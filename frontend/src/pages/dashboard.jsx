import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    role: "",
    email: "",
    department: "",
    salary: "",
  });

  const navigate = useNavigate();

  // Load user and employee data from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
    setUser(storedUser);
    setEmployees(storedEmployees);
  }, []);

  // Format DOB to DD-MM-YYYY
  const formatDOB = (dob) => {
    if (!dob) return "";
    const date = new Date(dob);
    return `${date.getDate().toString().padStart(2, "0")}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}-${date.getFullYear()}`;
  };

  // Add new employee to localStorage
  const handleAddEmployee = (e) => {
    e.preventDefault();
    const { name, role, email, department, salary } = newEmployee;
    if (!name || !role || !email || !department || !salary)
      return alert("Please fill all fields!");

    const updatedEmployees = [...employees, { ...newEmployee, id: Date.now() }];
    setEmployees(updatedEmployees);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    setNewEmployee({ name: "", role: "", email: "", department: "", salary: "" });
  };

  // Logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className=" mx-auto bg-white p-6 rounded-2xl shadow-md relative">
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">
          Employee Management Dashboard
        </h1>

        {/* Logged-in User Details */}
        {user && (
          <div className="bg-indigo-50 p-4 rounded-lg mb-6">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">Logged In User</h2>
            <div className="grid grid-cols-3 gap-2 text-gray-700">
              <p>
                <strong>Name:</strong> {user.name}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Date of Birth:</strong> {formatDOB(user.dob)}
              </p>
            </div>
          </div>
        )}

        {/* Add Employee Form */}
        <form
          onSubmit={handleAddEmployee}
          className="bg-gray-100 p-4 rounded-lg mb-8 shadow-sm"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Add New Employee</h2>
          <div className="grid grid-cols-5 gap-3 mb-3">
            <input
              type="text"
              placeholder="Name"
              value={newEmployee.name}
              onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Role"
              value={newEmployee.role}
              onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={newEmployee.email}
              onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
              className="border p-2 rounded"
            />
            <input
              type="text"
              placeholder="Department"
              value={newEmployee.department}
              onChange={(e) =>
                setNewEmployee({ ...newEmployee, department: e.target.value })
              }
              className="border p-2 rounded"
            />
            <input
              type="number"
              placeholder="Salary"
              value={newEmployee.salary}
              onChange={(e) =>
                setNewEmployee({ ...newEmployee, salary: e.target.value })
              }
              className="border p-2 rounded"
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
          >
            Add Employee
          </button>
        </form>

        {/* Employees Table */}
        <h2 className="text-lg font-semibold mb-3 text-gray-700">Employee Dashboard</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-indigo-100">
                <th className="border p-2">#</th>
                <th className="border p-2">Name</th>
                <th className="border p-2">Role</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Department</th>
                <th className="border p-2">Salary</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-4 text-gray-500">
                    No employees added yet.
                  </td>
                </tr>
              ) : (
                employees.map((emp, index) => (
                  <tr key={emp.id || index} className="hover:bg-gray-50">
                    <td className="border p-2 text-center">{index + 1}</td>
                    <td className="border p-2">{emp.name}</td>
                    <td className="border p-2">{emp.role}</td>
                    <td className="border p-2">{emp.email}</td>
                    <td className="border p-2">{emp.department}</td>
                    <td className="border p-2">₹{emp.salary}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
