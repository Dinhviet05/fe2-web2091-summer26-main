
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import {
  Button,
  Table,
  Form,
  Input,
  Modal,
  Space,
  Layout,
  Menu,
} from "antd";
import {
  PieChartOutlined,
  UserOutlined,
  DesktopOutlined,
} from "@ant-design/icons";
import type { FormProps } from "antd";

const { Header, Content, Sider } = Layout;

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
  const [collapsed, setCollapsed] = useState(false);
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

  const handleDelete = (key: string) => {
    setUsers(users.filter((user) => user.key !== key));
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
    {
      title: "Action",
      key: "action",
      render: (_: any, record: User) => (
        <Space>
          <Button type="link">Edit</Button>

          <Button
            danger
            type="link"
            onClick={() => handleDelete(record.key)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Layout style={{ minHeight: "100vh" }}>
        {/* Sidebar */}
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={(value) => setCollapsed(value)}
        >
          <div
            style={{
              color: "white",
              textAlign: "center",
              padding: "16px",
              fontSize: "20px",
              fontWeight: "bold",
            }}
          >
            WEB2091
          </div>

          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={[
              {
                key: "1",
                icon: <PieChartOutlined />,
                label: "Dashboard",
              },
              {
                key: "2",
                icon: <UserOutlined />,
                label: "Users",
              },
              {
                key: "3",
                icon: <DesktopOutlined />,
                label: "Products",
              },
            ]}
          />
        </Sider>

        {/* Main Layout */}
        <Layout>
          {/* Header */}
          <Header
            style={{
              background: "#fff",
              fontSize: "24px",
              fontWeight: "bold",
              paddingLeft: "20px",
            }}
          >
            Dashboard
          </Header>

          {/* Content */}
          <Content style={{ margin: "20px" }}>
            <div
              style={{
                background: "#fff",
                padding: "24px",
                borderRadius: "8px",
              }}
            >
              <h1 style={{ marginBottom: "20px" }}>
                Chào mừng đến với WEB2091
              </h1>

              <div style={{ marginBottom: "20px" }}>
                <Button type="default">Default</Button>{" "}
                <Button type="primary">Primary</Button>{" "}
                <Button type="text">Text</Button>{" "}
                <Button type="link">Link</Button>{" "}
                <Button type="dashed">Dashed</Button>
              </div>

              {/* Form */}
              <Form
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
                      message: "Please input your username!",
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
                      message: "Please input your email!",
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
                      message: "Please input your password!",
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

              {/* User Table */}
              <div style={{ marginTop: "40px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <h2>Danh sách User</h2>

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

              {/* Modal Add User */}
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
                        message: "Please input name!",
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
                        message: "Please input email!",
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
                        message: "Please input role!",
                      },
                    ]}
                  >
                    <Input />
                  </Form.Item>

                  <Button type="primary" htmlType="submit">
                    Add User
                  </Button>
                </Form>
              </Modal>
            </div>
          </Content>
        </Layout>
      </Layout>

      <Toaster />
    </>
  );
}

export default App;

