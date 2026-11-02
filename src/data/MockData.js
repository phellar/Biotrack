
import {
  FiGrid,
  FiUsers,
  FiClock,
  FiBarChart2,
  FiSettings,
} from "react-icons/fi";

export const stats = [
  {
    title: "Total Employees",
    value: "248",
    detail: "Registered employees",
    icon: FiUsers,
  },
  {
    title: "Present Today",
    value: "186",
    detail: "75% attendance",
    icon: FiUsers,
  },
  {
    title: "Late Arrivals",
    value: "12",
    detail: "Today's late arrivals",
    icon: FiClock,
  },
  {
    title: "Absent Today",
    value: "50",
    detail: "Employees not checked in",
    icon: FiBarChart2,
  },
];

export const employees = [
  {
    name: "John Adewale",
    id: "EMP001",
    department: "Engineering",
    time: "08:02 AM",
    status: "Present",
  },
  {
    name: "Mary Johnson",
    id: "EMP002",
    department: "Finance",
    time: "08:15 AM",
    status: "Late",
  },
  {
    name: "David Williams",
    id: "EMP003",
    department: "Operations",
    time: "07:55 AM",
    status: "Present",
  },
  {
    name: "Sarah Ibrahim",
    id: "EMP004",
    department: "Human Resources",
    time: "--",
    status: "Absent",
  },
];

export const navigation = [
  { label: "Dashboard", path: "/", icon: FiGrid },
  { label: "Employees", path: "/employees", icon: FiUsers },
  { label: "Attendance", path: "/attendance", icon: FiClock },
  { label: "Reports", path: "/reports", icon: FiBarChart2 },
  { label: "Settings", path: "/settings", icon: FiSettings },
];
