import { useState } from "react";
import { Button, Input, InputNumber, message, Space, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { generateMockData } from "../../data/mockData";
import type { Employee } from "../../types/table";

const EditableTable = () => {
    const [tableData, setTableData] = useState<Employee[]>(generateMockData());
    const [editingRowId, setEditingRowId] = useState<number | null>(null);
    const [editingData, setEditingData] = useState<Employee | null>(null);

    const handleEdit = (record: Employee) => {
        setEditingRowId(record.id);
        setEditingData({ ...record });
    };

    const resetEditing = () => {
        setEditingRowId(null);
        setEditingData(null);
    };

    const handleCancel = () => {
        resetEditing();
    };

    const handleSave = () => {
        if (!editingData) return;
        if (!editingData?.name.trim()) {
            message.error("Name is required");
            return;
        }
        if (!editingData.email.trim()) {
            message.error("Email is required");
            return;
        }
        if (editingData.salary < 0) {
            message.error("Salary cannot be negative");
            return;
        }
        if (editingData.quantity < 0) {
            message.error("Quantity cannot be negative");
            return;
        }
        const updatedRows = tableData.map((employee) => {
            if (employee.id === editingData.id) {
                return editingData;
            }
            return employee;
        });
        message.success("Data saved successfully");
        setTableData(updatedRows);
        resetEditing();
    };

    const columns: ColumnsType<Employee> = [
        {
            title: "ID",
            dataIndex: "id",
            width: 80,
        },

        {
            title: "Name",
            dataIndex: "name",

            render: (_, record) => {
                if (editingRowId === record.id) {
                    return (
                        <Input
                            value={editingData?.name}
                            onChange={(e) =>
                                setEditingData((prev) =>
                                    prev
                                        ? {
                                            ...prev,
                                            name: e.target.value,
                                        }
                                        : null
                                )
                            }
                        />
                    );
                }

                return record.name;
            },
        },

        {
            title: "Email",
            dataIndex: "email",

            render: (_, record) => {
                if (editingRowId === record.id) {
                    return (
                        <Input
                            value={editingData?.email}
                            onChange={(e) =>
                                setEditingData((prev) =>
                                    prev
                                        ? {
                                            ...prev,
                                            email: e.target.value,
                                        }
                                        : null
                                )
                            }
                        />
                    );
                }

                return record.email;
            },
        },

        {
            title: "Salary",
            dataIndex: "salary",

            render: (_, record) => {
                if (editingRowId === record.id) {
                    return (
                        <InputNumber
                            style={{ width: "100%" }}
                            value={editingData?.salary}
                            onChange={(value) =>
                                setEditingData((prev) =>
                                    prev
                                        ? {
                                            ...prev,
                                            salary: Number(value),
                                        }
                                        : null
                                )
                            }
                        />
                    );
                }

                return record.salary;
            },
        },

        {
            title: "Quantity",
            dataIndex: "quantity",

            render: (_, record) => {
                if (editingRowId === record.id) {
                    return (
                        <InputNumber
                            style={{ width: "100%" }}
                            value={editingData?.quantity}
                            onChange={(value) =>
                                setEditingData((prev) =>
                                    prev
                                        ? {
                                            ...prev,
                                            quantity: Number(value),
                                        }
                                        : null
                                )
                            }
                        />
                    );
                }

                return record.quantity;
            },
        },

        {
            title: "Actions",

            render: (_, record) => {
                if (editingRowId === record.id) {
                    return (
                        <Space>
                            <Button type="primary" onClick={handleSave}>
                                Save
                            </Button>

                            <Button danger onClick={handleCancel}>
                                Cancel
                            </Button>
                        </Space>
                    );
                }

                return (
                    <Button
                        type="link"
                        onClick={() => handleEdit(record)}
                    >
                        Edit
                    </Button>
                );
            },
        },
    ];

    return (
        <Table
            rowKey="id"
            columns={columns}
            dataSource={tableData}
            pagination={false}
            scroll={{ y: 600 }}
        />
    );
};

export default EditableTable;