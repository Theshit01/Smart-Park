import {
  DownOutlined,
  UserOutlined,
  PoweroffOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Dropdown, Space } from "antd";
import { clearToken } from "@/store/modules/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const items: MenuProps["items"] = [
  {
    key: "1",
    label: "个人中心",
    icon: <UserOutlined />,
  },
  {
    key: "2",
    label: "退出登录",
    icon: <PoweroffOutlined />,
  },
];

const MyHeader = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onClick: MenuProps["onClick"] = ({ key }) => {
    if (key === "1") {
      // 跳转到个人中心页面
      navigate("/personal");
    } else {
      dispatch(clearToken());
    }
  };
  return (
    <Dropdown menu={{ items, onClick }}>
      <Space>
        欢迎您,{sessionStorage.getItem("username")}
        <DownOutlined />
      </Space>
    </Dropdown>
  );
};

export default MyHeader;
