import { useState } from "react";
import { Table, message } from "antd";
import type { Employee } from "../../types/table";
import { generateMockData } from "../../data/mockData";
import { validateEmployee } from "./validation";
import { getColumns } from "./columns";
import TableToolbar from "./TableToolbar";

const EditableTable = () => {
    const [tableData, setTableData] = useState<Employee[]>(generateMockData());
    const [editingRowId, setEditingRowId] = useState<number | null>(null);
    const [editingData, setEditingData] = useState<Employee | null>(null);
    const [history, setHistory] = useState<Record<number, Employee>>({});

    const resetEditing = () => {
        setEditingRowId(null);
        setEditingData(null);
    };

    const handleEdit = (record: Employee) => {
        setEditingRowId(record.id);
        setEditingData({ ...record });
    };

    const handleCancel = () => {
        resetEditing();
    };

    const handleSave = () => {
        if (!editingData) return;
        const error = validateEmployee(editingData);
        if (error) {
            message.error(error);
            return;
        }

        const previousRow = tableData.find(
            (employee) => employee.id === editingData.id
        );

        if (previousRow) {
            setHistory((prev) => ({
                ...prev,
                [editingData.id]: previousRow,
            }));
        }

        const updatedRows = tableData.map((employee) => {
            if (employee.id === editingData.id) {
                return editingData;
            }
            return employee;
        });
        setTableData(updatedRows);
        message.success("Row updated successfully");
        resetEditing();
    };

    const handleUndo = (id: number) => {
        const previousRow = history[id];
        if (!previousRow) return;
        const updatedRows = tableData.map((employee) => {
            if (employee.id === id) {
                return previousRow;
            }
            return employee;
        });

        setTableData(updatedRows);
        const updatedHistory = { ...history };
        delete updatedHistory[id];
        setHistory(updatedHistory);
        message.success("Undo completed");
    };

    const columns = getColumns({
        editingRowId,
        editingData,
        setEditingData,
        handleEdit,
        handleSave,
        handleCancel,
        handleUndo,
        history,
    });

    return (
        <>
            <TableToolbar />
            <Table<Employee>
                rowKey="id"
                columns={columns}
                dataSource={tableData}
                pagination={false}
                scroll={{
                    y: 600,
                }}
            />
        </>
    );
};

export default EditableTable;