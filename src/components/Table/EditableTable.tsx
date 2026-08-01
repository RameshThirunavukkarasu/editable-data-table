import { Button, Space, Table } from "antd";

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
      columns={columns}
      dataSource={[]}
      rowKey="id"
      pagination={false}
    />
  );
};

export default EditableTable;