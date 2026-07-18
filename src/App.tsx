import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import { Button, Table, Form, Input, Modal } from "antd";
import type { FormProps } from "antd";
import Bai1 from "./lap2/bai1";
import Bai2 from "./lap2/bai2";
import Bai3 from "./lap2/bai3";
import Lap3bai1 from "./lap3/lap3bai1";
import Lap3bai2 from "./lap3/lap3bai2";
import Lap3bai3 from "./lap3/lap3bai3";
import Lap3bai4 from "./lap3/lap3bai4";
import bai1lap4 from "./lap4/bai1lap4";
import Bai1lap4 from "./lap4/bai1lap4";
import Add from "./lap5/add";

type FieldType = {
  username?: string;
  email?: string;
  password?: string;
};

interface User {
  key: string;
  name: string;
  email: string;
  role: string;
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [users, setUsers] = useState<User[]>([
    {
      key: "1",
      name: "Nguyễn Văn A",
      email: "vana@gmail.com",
      role: "Admin",
    },
    {
      key: "2",
      name: "Trần Văn B",
      email: "vanb@gmail.com",
      role: "User",
    },
    {
      key: "3",
      name: "Lê Văn C",
      email: "vanc@gmail.com",
      role: "Manager",
    },
  ]);

  const [form] = Form.useForm();

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleAddUser = (values: {
    name: string;
    email: string;
    role: string;
  }) => {
    const newUser: User = {
      key: Date.now().toString(),
      name: values.name,
      email: values.email,
      role: values.role,
    };

    setUsers([...users, newUser]);
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
  ];

  return (
    <>
    
      <nav className="bg-blue-600 text-white shadow">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="#" className="text-xl font-semibold">
            <strong>WEB2091 App</strong>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="#" className="hover:text-gray-200">
              Trang chủ
            </Link>

            <Link to="/list" className="hover:text-gray-200">
              Danh sách
            </Link>

            <Link to="/add" className="hover:text-gray-200">
              Thêm mới
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="#" className="hover:text-gray-200">
              Đăng nhập
            </Link>

            <Link to="#" className="hover:text-gray-200">
              Đăng ký
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto mt-10 px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Chào mừng đến với WEB2091
        </h1>

        <div className="flex gap-2 justify-center mb-8">
          <Button type="default">Default</Button>
          <Button type="primary">Primary</Button>
          <Button type="text">Text</Button>
          <Button type="link">Link</Button>
          <Button type="dashed">Dashed</Button>
        </div>

     
        {/* <Form
          name="basic"
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 12 }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<FieldType>
            label="Username"
            name="username"
            rules={[
              {
                required: true,
                message: "Vui lòng nhập username!",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                message: "Vui lòng nhập email!",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: "Vui lòng nhập password!",
              },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 6, span: 12 }}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
               
        <div className="mt-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Danh sách User</h2>

            <Button type="primary" onClick={showModal}>
              Add User
            </Button>
          </div>

          <Table<User>
            columns={columns}
            dataSource={users}
            pagination={{ pageSize: 5 }}
          />
        </div>

      
        <Modal
          title="Add User"
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAddUser}
          >
            <Form.Item
              label="Name"
              name="name"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập name!",
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập email!",
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Role"
              name="role"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập role!",
                },
              ]}
            >
              <Input />
            </Form.Item>

            <Button type="primary" htmlType="submit">
              Add User
            </Button>
          </Form>
        </Modal> */}
          {/* <Bai1 />
          <Bai2 />
          <Bai3 />  */}
          {/* <Lap3bai1 />
          <Lap3bai2 />
          <Lap3bai3 /> */}
          {/* <Lap3bai4 /> */}
         {/* <Bai1lap4 /> */}
         <Add/>

      </div>
      <Toaster />
    </>
  );
}

export default App;