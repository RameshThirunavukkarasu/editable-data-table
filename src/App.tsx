import { Layout, Typography } from "antd";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          background: "#1677ff",
        }}
      >
        <Title
          level={3}
          style={{
            color: "#fff",
            margin: 0,
          }}
        >
          Editable Data Table
        </Title>
      </Header>

      <Content
        style={{
          padding: "24px",
        }}
      >
        <h2>Inital Setup</h2>
      </Content>
    </Layout>
  );
}

export default App;