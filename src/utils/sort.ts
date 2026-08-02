import type { Employee } from "../types/table";

export const stringSorter = (
  a: keyof Employee,
  b: keyof Employee
) => {
  return (first: Employee, second: Employee) =>
    String(first[a]).localeCompare(String(second[b]));
};

export const numberSorter = (
  key: keyof Employee
) => {
  return (first: Employee, second: Employee) =>
    Number(first[key]) - Number(second[key]);
};