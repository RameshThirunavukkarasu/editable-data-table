import { Button, Space, Table } from "antd";
import { generateMockData } from "../../data/mockData";
import type { Employee } from "../../types/table";

const tableData: Employee[] = generateMockData();

const columns = [
    {
        title: "ID",
        dataIndex: "id",
    },
    {
        title: "Name",
        dataIndex: "name",
    },
    {
        title: "Email",
        dataIndex: "email",
    },
    {
        title: "Salary",
        dataIndex: "salary",
    },
    {
        title: "Quantity",
        dataIndex: "quantity",
    },
    {
        title: "Actions",
        render: () => (
            <Space>
                <Button type="link">
                    Edit
                </Button>
            </Space>
        ),
    },
];

const EditableTable = () => {
    return (
        <Table
            rowKey="id"
            columns={columns}
            dataSource={tableData}
            pagination={false}
        />
    );
};

export default EditableTable;