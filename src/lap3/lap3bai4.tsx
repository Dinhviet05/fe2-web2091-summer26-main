import { Form, Input, Button, Select, Card } from "antd";;
import { useState } from "react";

const Lap3bai4 = () => {
    const[products, setProducts] = useState<any>(null);
  const onFinish = (values: any) => {
    console.log(values);
    setProducts(values);
  };

  return (
    <>
    <Form layout="vertical" onFinish={onFinish}>
      <Form.Item label="Title" name="name" rules={[{ required: true, message: "Vui lòng nhập title" }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Danh mục" name="category" rules={[{ required: true, message: "Vui lòng chọn danh mục" }]}>
        <Select
          placeholder="Chọn danh mục"
          options={[
            { label: "Laptop", value: "laptop" },
            { label: "Điện thoại", value: "phone" },
            { label: "Tablet", value: "tablet" },
            { label: "Phụ kiện", value: "accessory" },
          ]}
        />
      </Form.Item>
         <Form.Item label="Slug" name="slug" rules={[{ required: true, message: "Vui lòng nhập slug" }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Content" name="description"  rules={[{ required: true, message: "Vui lòng nhập content" }]}>
        <Input.TextArea rows={4} />
      </Form.Item>
           <Form.Item label="Image URL" name="image" rules={[{ required: true, message: "Vui lòng nhập image URL" }]}>
        <Input />
      </Form.Item>
      <Button htmlType="submit">
        Thêm sản phẩm
      </Button>
    </Form>
 {products && (
        <Card>
          <p>Title: {products.name}</p>

          <p>Danh mục: {products.category}</p>

          <p>Slug: {products.slug}</p>

          <p>Content: {products.description}</p>

          <p>Image URL: <img src={products.image} alt={products.name}/></p>
        </Card>
      )}
    </>
  );
};

export default Lap3bai4;