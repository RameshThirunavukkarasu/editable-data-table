import Papa from "papaparse";
import type { Employee } from "../types/table";

export const exportEmployeesToCsv = (
  employees: Employee[]
) => {
  const csv = Papa.unparse(employees);

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "employees.csv";

  link.click();

  window.URL.revokeObjectURL(url);
};