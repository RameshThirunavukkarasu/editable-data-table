import { Button, Col, Input, InputNumber, Row } from "antd";

const TableToolbar = () => {
  return (
    <Row
      gutter={[16, 16]}
      align="middle"
      style={{
        marginBottom: 20,
      }}
    >
      <Col xs={24} md={10}>
        <Input.Search
          placeholder="Search by Name or Email"
          allowClear
        />
      </Col>

      <Col xs={24} md={6}>
        <InputNumber
          placeholder="Minimum Salary"
          style={{
            width: "100%",
          }}
        />
      </Col>

      <Col xs={24} md={4}>
        <Button
          block
          danger
        >
          Clear Filters
        </Button>
      </Col>
    </Row>
  );
};

export default TableToolbar;