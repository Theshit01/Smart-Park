import ReactDOM from "react-dom/client";
import "./index.scss";
import "normalize.css";
import "./mock";
import store from "./store";
import { Provider } from "react-redux";
import zhCN from "antd/locale/zh_CN";
import App from "@/App";
import { ConfigProvider } from "antd";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <Provider store={store}>
    <ConfigProvider locale={zhCN}>
      <App />
    </ConfigProvider>
  </Provider>
);
