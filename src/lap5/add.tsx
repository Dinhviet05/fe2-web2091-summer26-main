import { Form, Input, Button, Select } from "antd";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

interface Story {
  title: string;
  author: string;
  cover: string;
  description: string;
  categoryId: number;
}

const Add = () => {
  
  const navigate = useNavigate();

 
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await axios.get(
        "http://localhost:3000/categories"
      );

      return res.data;
    },
  });

 
  const mutation = useMutation({
    mutationFn: async (data: Story) => {
      const res = await axios.post(
        "http://localhost:3000/stories",
        data
      );

      return res.data;
    },


    onSuccess: () => {
      toast.success("Thêm truyện thành công");

  
      navigate("/");
    },

    
    onError: () => {
      toast.error("Có lỗi xảy ra");
    },
  });

 
  const onFinish = (values: Story) => {
    mutation.mutate(values);
  };

  return (
    <Form
      layout="vertical"
      onFinish={onFinish}
      style={{ maxWidth: 500 }}
    >
     
      <Form.Item
        label="Tên truyện"
        name="title"
        rules={[
          {
            required: true,
            message: "Nhập tên truyện",
          },
        ]}
      >
        <Input />
      </Form.Item>


      <Form.Item
        label="Tác giả"
        name="author"
      >
        <Input />
      </Form.Item>

  
      <Form.Item
        label="Danh mục"
        name="categoryId"
        rules={[
          {
            required: true,
            message: "Chọn danh mục",
          },
        ]}
      >
        <Select
          placeholder="Chọn danh mục"
          options={categories?.map((item: any) => ({
            value: item.id,
            label: item.title,
          }))}
        />
      </Form.Item>


      <Form.Item
        label="Image URL"
        name="cover"
      >
        <Input />
      </Form.Item>

  
      <Form.Item
        label="Mô tả"
        name="description"
      >
        <Input.TextArea rows={4} />
      </Form.Item>

     
     <Button type="primary" htmlType="submit" loading={mutation.isPending}>Thêm truyện</Button>
    </Form>
  );
};

export default Add;