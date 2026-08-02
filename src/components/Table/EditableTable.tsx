import { useMemo, useState } from "react";
import { Table, message } from "antd";
import type { Employee } from "../../types/table";
import { generateMockData } from "../../data/mockData";
import { validateEmployee } from "./validation";
import { getColumns } from "./columns";
import TableToolbar from "./TableToolbar";
import { filterEmployees } from "../../utils/filter";
import { exportEmployeesToCsv } from "../../utils/exportCsv";

const EditableTable = () => {
    const [tableData, setTableData] = useState<Employee[]>(generateMockData());
    const [editingRowId, setEditingRowId] = useState<number | null>(null);
    const [editingData, setEditingData] = useState<Employee | null>(null);
    const [history, setHistory] = useState<Record<number, Employee>>({});
    const [searchText, setSearchText] = useState("");
    const [minimumSalary, setMinimumSalary] = useState<number | null>(null);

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

    const filteredData = useMemo(() => {
        return filterEmployees(tableData, {
            searchText,
            minimumSalary,
        });
    }, [
        tableData,
        searchText,
        minimumSalary,
    ]);

    const handleClearFilters = () => {
        setSearchText("");
        setMinimumSalary(null);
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

    const handleExport = () => {
        exportEmployeesToCsv(filteredData);
    };

    return (
        <>
            <TableToolbar
                searchText={searchText}
                minimumSalary={minimumSalary}
                onSearchChange={setSearchText}
                onSalaryChange={setMinimumSalary}
                onClearFilters={handleClearFilters}
                onExport={handleExport}
            />
            <div
                style={{
                    marginBottom:16,
                    fontWeight:600
                }}
            >

            Total Employees : {filteredData.length}

            </div>
            <Table<Employee>
            rowKey="id"
            size="middle"
            bordered
            columns={columns}
            dataSource={filteredData}
            pagination = {{ pageSize: 15,showSizeChanger: false }}
            virtual
            scroll={{
                x: "max-content",
                y: 650,
            }}
        />
        </>
    );
};

export default EditableTable;