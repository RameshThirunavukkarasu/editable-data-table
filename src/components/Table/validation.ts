import type { Employee } from "../../types/table";

export const validateEmployee = (employee: Employee): string | null => {
  if (!employee.name.trim()) {
    return "Name is required";
  }

  if (!employee.email.trim()) {
    return "Email is required";
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(employee.email)) {
    return "Please enter a valid email";
  }

  if (employee.salary < 0) {
    return "Salary cannot be negative";
  }

  if (employee.quantity < 0) {
    return "Quantity cannot be negative";
  }

  return null;
};