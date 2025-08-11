import { Form, Input, DatePicker, Radio, Button, Card } from "antd";
import type { FormProps } from "antd";
import { useForm } from "antd/es/form/Form";
const Articles = () => {
  type FieldType = {
    name?: string;
    subheading?: string;
    date?: string;
    scale?: string;
    content?: string;
    remember?: string;
  };
  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
    form.resetFields();
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };
  const [form] = useForm();
  return (
    <div>
      <Card>
        <Form
          name="basic"
          form={form}
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="文章标题"
            name="title"
            rules={[{ required: true, message: "请输入文章标题!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="副标题"
            name="subheading"
            rules={[{ required: true, message: "请输入副标题!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="发布日期"
            name="date"
            rules={[{ required: true, message: "请选择发布日期!" }]}
          >
            <DatePicker />
          </Form.Item>
          <Form.Item
            label="可见范围"
            name="scale"
            rules={[{ required: true, message: "请选择可见范围!" }]}
          >
            <Radio.Group>
              <Radio value={"1"}>所有</Radio>
              <Radio value={"2"}>物业</Radio>
              <Radio value={"3"}>公司</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item
            label="文章内容"
            name="content"
            rules={[{ required: true, message: "请输入文章内容!" }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              提交
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Articles;
