import { Card, Layout } from "antd";

import PageHeader from "./components/Common/PageHeader";
import EditableTable from "./components/Table/EditableTable";

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content style={{padding: 20,background: "#f5f5f5"}}>
        <Card>
          <PageHeader />
          <EditableTable />
        </Card>
      </Content>
    </Layout>
  );
}

export default App;