import type { Employee } from "../types/table";

export interface FilterOptions {
  searchText: string;
  minimumSalary: number | null;
}

export const filterEmployees = (
  employees: Employee[],
  filters: FilterOptions
): Employee[] => {
  const { searchText, minimumSalary } = filters;

  return employees.filter((employee) => {
    const matchesSearch =
      employee.name
        .toLowerCase()
        .includes(searchText.toLowerCase()) ||
      employee.email
        .toLowerCase()
        .includes(searchText.toLowerCase());

    const matchesSalary =
      minimumSalary === null ||
      employee.salary >= minimumSalary;

    return matchesSearch && matchesSalary;
  });
};