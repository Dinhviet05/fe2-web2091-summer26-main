import { useMutation, useQuery, useQueryClient  } from "@tanstack/react-query";
import { Button, Form, Input, Spin } from "antd";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";


function Baitaplap6() {
  
 const [form] = Form.useForm();
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {data} = useQuery ({
    queryKey: ["story", id],
    queryFn: async () =>{
       const res = await axios.get(`http://localhost:3000/stories/${id}`);
      return res.data;
    },
  })

    useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
    }
  }, [data]);

  
  const mutation = useMutation({
    mutationFn: async (values: any) => {
      return axios.put(`http://localhost:3000/stories/${id}`, values);
    },
    onSuccess: () => {
      
      queryClient.invalidateQueries({ queryKey: ["stories"] });

      
      navigate("/");
    },
  });

  const onFinish = (values: any) => {
    mutation.mutate(values);
  };

  // if (isLoading) return <Spin />;


  return (
    <div>
      <h2>Lab 6</h2>
      <Form  form={form} layout="vertical" onFinish={onFinish}>
      
        <Form.Item label="Image URL" name="image">
        <Input />
        </Form.Item>
        <Form.Item label="Tên truyện" name="title">
        <Input />
        </Form.Item>
        <Form.Item label="Tác giả" name="author">
        <Input />
        </Form.Item>
        <Form.Item label="mô tả" name="description">
        <Input />
        </Form.Item>
        <Form.Item label="Created At" name="createdAt">
        <Input />
        </Form.Item>
        <Button htmlType="submit" loading={mutation.isPending}>Submit</Button>
      </Form>
    </div>
  );
}

export default Baitaplap6;