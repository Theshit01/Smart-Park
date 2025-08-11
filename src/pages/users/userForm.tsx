import { Modal, Form, Input, Row, Col, Radio, message } from "antd";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { editUser } from "@/api/users";

interface UserFormProps {
  isModalOpen: boolean;
  modalTitle: string;
  handleCancel: () => void;
  loadData: () => void;
}

const UserForm = (props: UserFormProps) => {
  const { isModalOpen, modalTitle, handleCancel, loadData } = props;
  const { userData } = useSelector((state: any) => state.userSlice);
  const [form] = Form.useForm();
  const handleSubmit = () => {
    form
      .validateFields()
      .then(async (res) => {
        const { data } = await editUser(res);
        message.success(data);
        handleCancel();
        loadData();
      })
      .catch((err) => {
        console.error("Form validation failed:", err);
        message.error("请检查表单填写是否正确");
      });
  };
  useEffect(() => {
    modalTitle === "新增企业"
      ? form.resetFields()
      : form.setFieldsValue(userData);
  }, [isModalOpen, modalTitle]);
  return (
    <Modal
      title={modalTitle}
      closable={{ "aria-label": "Custom Close Button" }}
      open={isModalOpen}
      onCancel={handleCancel}
      onOk={handleSubmit}
      width={800}
    >
      <Form
        form={form}
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        autoComplete="off"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="客户名称"
              name={"name"}
              rules={[{ required: true, message: "请输入客户名称!" }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="联系电话"
              name={"tel"}
              rules={[
                { required: true, message: "请输入联系电话!" },
                {
                  pattern: /^[1][3-9][0-9]{9}$/,
                  message: "请输入正确的手机号",
                },
              ]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="经营状态"
              name={"status"}
              rules={[{ required: true, message: "请选择经营状态!" }]}
            >
              <Radio.Group>
                <Radio value={"1"}>经营中</Radio>
                <Radio value={"2"}>暂停营业</Radio>
                <Radio value={"3"}>已关闭</Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="所属行业"
              name={"business"}
              rules={[{ required: true, message: "请输入所属行业!" }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="邮箱"
              name={"email"}
              rules={[
                { required: true, message: "请输入邮箱!" },
                {
                  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "请输入正确的邮箱地址",
                },
              ]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="统一信用代码"
              name={"creditCode"}
              rules={[{ required: true, message: "请输入信用代码!" }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="工商注册号"
              name={"industryNum"}
              rules={[{ required: true, message: "请输入工商注册号!" }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="组织机构代码"
              name={"organizationCode"}
              rules={[{ required: true, message: "请输入组织机构代码!" }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="法人名"
              name={"legalPerson"}
              rules={[{ required: true, message: "请输入法人名!" }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default UserForm;
