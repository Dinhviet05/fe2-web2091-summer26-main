import { Form, Button, Input } from "antd";


function lap3bai1 () {
    const onFinish = (data: any) => {
        console.log(data);
    };
    return (
        <Form onFinish={onFinish} layout="vertical">
            <Form.Item 
            label="Email" 
            name="email"
            rules={[
                    { required: true, message: "Vui lòng nhập email" },
                    { type: "email", message: "Email không hợp lệ" },
            ]}>
                <Input/>
            </Form.Item>
                <Form.Item 
                label="Password" 
                name="password"
                rules={[
                    { required: true, message: "Vui lòng nhập mật khẩu" },
                    { min: 6,message: "Mật khẩu phải có ít nhất 6 ký tự" },
            ]}>
                <Input.Password/>
            </Form.Item>
    

            <Button htmlType="submit">
                Login
            </Button>
        </Form>

    );
}
export default lap3bai1;