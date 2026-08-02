import type { Employee } from "../types/table";

const firstNames = [
    "Ramesh",
    "Swetha",
    "Raja",
    "Praveen",
    "Selva",
    "Sundar",
    "Kavi",
    "Venkat",
    "Dhiwakar",
    "Sathish",
];

const lastNames = [
    "Kumar",
    "Sharma",
    "Singh",
    "Patel",
    "Joseph",
    "Das",
    "Verma",
    "Reddy",
    "Gupta",
    "Roy",
];

export const generateMockData = (
    totalRecords: number = 10000
): Employee[] => {
    return Array.from({ length: totalRecords }, (_, index) => {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

        return {
            id: index + 1,
            name: `${firstName} ${lastName}`,
            email: `user${index + 1}@gmail.com`,
            salary: Math.floor(Math.random() * 90000) + 10000,
            quantity: Math.floor(Math.random() * 100),
        };
    });
};