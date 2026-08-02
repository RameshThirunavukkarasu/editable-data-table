import { Button, Col, Input, InputNumber, Row } from "antd";

interface TableToolbarProps {
    searchText: string;
    minimumSalary: number | null;
    onSearchChange: (value: string) => void;
    onSalaryChange: (value: number | null) => void;
    onClearFilters: () => void;
    onExport: () => void;
}

const TableToolbar = ({
    searchText,
    minimumSalary,
    onSearchChange,
    onSalaryChange,
    onClearFilters,
    onExport,
}: TableToolbarProps) => {
    return (
        <Row
            gutter={[16, 16]}
            align="middle"
            style={{ marginBottom: 20 }}
        >
            <Col xs={24} md={10}>
                <Input.Search
                    allowClear
                    placeholder="Search by Name or Email"
                    value={searchText}
                    onChange={(e) =>
                        onSearchChange(e.target.value)
                    }
                />
            </Col>

            <Col xs={24} md={6}>
                <InputNumber
                    style={{ width: "100%" }}
                    placeholder="Minimum Salary"
                    value={minimumSalary}
                    onChange={(value) =>
                        onSalaryChange(value)
                    }
                />
            </Col>

            <Col xs={24} md={4}>
                <Button
                    danger
                    block
                    onClick={onClearFilters}
                >
                    Clear Filters
                </Button>
            </Col>

            <Col xs={24} md={4}>
                <Button
                    type="primary"
                    block
                    onClick={onExport}
                >
                    Export CSV
                </Button>
            </Col>
        </Row>
    );
};

export default TableToolbar;