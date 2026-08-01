import { Button, Col, Input, InputNumber, Row } from "antd";
import {
  DownloadOutlined,
  ClearOutlined,
} from "@ant-design/icons";

const TableToolbar = () => {
  return (
    <>
      <Row gutter={16}>
        <Col span={6}>
          <Input placeholder="Search Name" />
        </Col>

        <Col span={6}>
          <Input placeholder="Search Email" />
        </Col>

        <Col span={4}>
          <InputNumber
            placeholder="Min Salary"
            style={{ width: "100%" }}
          />
        </Col>

        <Col span={4}>
          <InputNumber
            placeholder="Max Salary"
            style={{ width: "100%" }}
          />
        </Col>
      </Row>

      <Row
        style={{
          marginTop: 20,
          marginBottom: 20,
        }}
      >
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          style={{ marginRight: 10 }}
        >
          Export CSV
        </Button>

        <Button danger icon={<ClearOutlined />}>
          Clear Filters
        </Button>
      </Row>
    </>
  );
};

export default TableToolbar;