import { Form, Button, Input, InputNumber } from "antd";


function lap3bai3 () {
    const onFinish = (data: any) => {
        console.log(data);
    };
    return (
        
        <Form onFinish={onFinish} layout="vertical">
            <Form.Item 
            label="Tên sản phẩm" 
            name="name"
            rules={[
                    { required: true, message: "Vui lòng nhập tên sản phẩm" },
            ]}>
                <Input/>
            </Form.Item>
                <Form.Item 
                label="Giá" 
                name="price"
                rules={[
                    { required: true, message: "Vui lòng nhập giá" },
                    { type: "number", message: "Giá phải là một số hợp lệ" },
            ]}>
                <InputNumber />
            </Form.Item>

                <Form.Item 
                label="Số lượng" 
                name="quantity"
                rules={[
                    { required: true, message: "Vui lòng nhập số lượng" },
                    { type: "number", message: "Số lượng phải là một số hợp lệ" },
            ]}>
                <InputNumber />
            </Form.Item>

                <Form.Item 
                label="Mô tả" 
                name="description"
                rules={[
                    { required: true, message: "Vui lòng nhập mô tả" },
                ]}>
                <Input />
            </Form.Item>
    
    

            <Button htmlType="submit">
                Thêm sản phẩm
            </Button>
        </Form>

    );
}
export default lap3bai3;