import { Form, Input, Button } from "antd";
const lap3bai2 = () => {
  const onFinish = (values: any) => {
    console.log(values);
  };
  return (
      <Form layout="vertical" onFinish={onFinish} style={{ maxWidth: 500 }}>
      <Form.Item
        label="Tên"
        name="name"
        rules={[{ required: true, message: "Nhập tên" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, type: "email", message: "Nhập email hợp lệ" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item 
      label="Mật khẩu" 
      name="password" 
      rules={[{ required: true, message: "Nhập mật khẩu" }]}>
        <Input.Password />
        </Form.Item>

       <Form.Item 
       label="Xác nhận mật khẩu" 
       name="confirmPassword" 
       dependencies={["password"]}
        rules={[
    { required: true, message: "Vui lòng xác nhận mật khẩu!"},
    ({ getFieldValue }) => ({
      validator(_, value) {
        if (!value || getFieldValue("password") === value) {
          return Promise.resolve();
        }
        return Promise.reject(
          new Error("Mật khẩu xác nhận không khớp!")
        );
      },
    }),
  ]}>
        <Input.Password />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Đăng ký
        </Button>
      </Form.Item>
    </Form>
  );
}
export default lap3bai2;
