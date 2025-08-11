import NavLeft from "@/components/navLeft";
import MyBreadCrumb from "@/components/myBreadcrumb";
import { Layout, theme } from "antd";
import MyHeader from "@/components/header";
import { Outlet } from "react-router-dom";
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
        <Header
          style={{
            paddingRight: "20px",
            background: colorBgContainer,
            textAlign: "right",
          }}
        >
          <MyHeader />
        </Header>
        <Content
          style={{
            margin: "0 16px",
            height: "90vh",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <MyBreadCrumb />
          <div
            style={{
              padding: 24,
              minHeight: 360,
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          Peng Yuan ©{new Date().getFullYear()} Created by xj UED
        </Footer>
      </Layout>
    </Layout>
  );
};

export default Home;
