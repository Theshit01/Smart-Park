import "./index.scss";

import { Button, Form, Input, message } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import logo from "@/assets/logo.png";
import bg from "@/assets/bg.jpg";
import lgbg from "@/assets/lgbg.jpg";
import { login } from "@/api/users";
import { setToken } from "@/store/modules/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Login = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const handleLogin = () => {
    form
      .validateFields()
      .then(async (res) => {
        setIsLoading(true);
        const logData = await login(res);
        setIsLoading(false);
        console.log(logData);
        dispatch(setToken(logData.data.token));
        sessionStorage.setItem("username", logData.data.username);
        sessionStorage.setItem("btnAuth", JSON.stringify(logData.data.btnAuth));
        navigate("/", { replace: true });
        message.success(logData.message);
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
      });
  };

  return (
    <div className="login" style={{ backgroundImage: `url(${bg})` }}>
      <div className="lgbg" style={{ backgroundImage: `url(${lgbg})` }}>
        <div className="part">
          <div className="title">
            <div className="logo">
              <img src={logo} width={100} alt="" />
            </div>
            <h1>朋远智慧园区管理平台</h1>
          </div>
          <Form form={form}>
            <Form.Item
              name="username"
              rules={[{ required: true, message: "用户名不能为空" }]}
            >
              <Input prefix={<UserOutlined />} placeholder="请输入您的用户名" />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "密码不能为空" }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="请输入您的密码"
              />
            </Form.Item>

            <Form.Item label={null}>
              <Button
                type="primary"
                htmlType="submit"
                style={{ width: "100%" }}
                onClick={handleLogin}
                loading={isLoading}
              >
                登录
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
