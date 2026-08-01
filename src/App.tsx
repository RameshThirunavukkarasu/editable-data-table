import { Card, Layout } from "antd";

import PageHeader from "./components/Common/PageHeader";
import EditableTable from "./components/Table/EditableTable";
import TableToolbar from "./components/Table/TableToolbar";

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content style={{padding: 20,background: "#f5f5f5"}}>
        <Card>
          <PageHeader />

          <TableToolbar />

          <EditableTable />
        </Card>
      </Content>
    </Layout>
  );
}

export default App;