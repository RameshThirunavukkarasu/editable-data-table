import { Button, Input, InputNumber, Space } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Employee } from "../../types/table";
import { stringSorter, numberSorter } from "../../utils/sort";

interface ColumnProps {
  editingRowId: number | null;
  editingData: Employee | null;

  setEditingData: React.Dispatch<
    React.SetStateAction<Employee | null>
  >;

  handleEdit: (record: Employee) => void;
  handleSave: () => void;
  handleCancel: () => void;
  handleUndo: (id: number) => void;

  history: Record<number, Employee>;
}

export const getColumns = ({
  editingRowId,
  editingData,
  setEditingData,
  handleEdit,
  handleSave,
  handleCancel,
  handleUndo,
  history,
}: ColumnProps): ColumnsType<Employee> => {
  return [
    {
      title: "ID",
      dataIndex: "id",
      width: 80,
    },

    {
      title: "Name",
      dataIndex: "name",
      sorter: stringSorter("name", "name"),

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
      sorter: stringSorter("email", "email"),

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
      sorter: numberSorter("salary"),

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
      sorter: numberSorter("quantity"),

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
      width: 220,

      render: (_, record) => {
        if (editingRowId === record.id) {
          return (
            <Space>
              <Button
                type="primary"
                onClick={handleSave}
              >
                Save
              </Button>

              <Button
                danger
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </Space>
          );
        }
        return (
          <Space>
            <Button
              type="link"
              onClick={() => handleEdit(record)}
            >
              Edit
            </Button>

            {history[record.id] && (
              <Button
                type="link"
                danger
                onClick={() => handleUndo(record.id)}
              >
                Undo
              </Button>
            )}
          </Space>
        );
      },
    },
  ];
};