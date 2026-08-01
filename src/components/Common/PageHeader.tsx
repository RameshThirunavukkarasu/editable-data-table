import { Typography } from "antd";

const { Title } = Typography;

const PageHeader = () => {
  return (
    <Title level={3} style={{ marginBottom: 24 }}>
      Editable Data Table
    </Title>
  );
};

export default PageHeader;