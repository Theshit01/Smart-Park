import NavLeft from "@/components/navLeft";
import MyBreadCrumb from "@/components/myBreadcrumb";
import { Layout, theme } from "antd";
import MyHeader from "@/components/header";
const { Header, Content, Footer, Sider } = Layout;

const Home = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider>
        <NavLeft />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <MyHeader />
        </Header>
        <Content style={{ margin: "0 16px" }}>
          <MyBreadCrumb />
          <div
            style={{
              padding: 24,
              minHeight: 360,
            }}
          >
            Bill is a cat.
          </div>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
};

export default Home;
