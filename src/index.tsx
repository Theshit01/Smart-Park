import ReactDOM from "react-dom/client";
import "./index.scss";
import "normalize.css";
import "./mock";
import store from "./store";
import { Provider } from "react-redux";
import App from "@/App";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
