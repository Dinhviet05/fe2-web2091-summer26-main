import { Button, Space, Table } from "antd";

function Bai3() {
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status: string) =>
        status === "active" ? (
          <Button type="primary">Active</Button>
        ) : (
          <Button type="primary" danger>
            Inactive
          </Button>
        ),
    },
    {
      title: "Action",
      render: () => (
       <Space>
          <Button type="primary">Edit</Button>
          <Button type="primary" danger>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const dataSource = [
    {
      key: 1,
      id: 1,
      name: "Nguyễn Văn A",
      email: "vana@gmail.com",
      status: "active",
    },
    {
      key: 2,
      id: 2,
      name: "Trần Văn B",
      email: "vanb@gmail.com",
      status: "inactive",
    },
    {
      key: 3,
      id: 3,
      name: "Lê Văn C",
      email: "vanc@gmail.com",
      status: "active",
    },
    {
      key: 4,
      id: 4,
      name: "Phạm Văn D",
      email: "vand@gmail.com",
      status: "inactive",
    },
    {
      key: 5,
      id: 5,
      name: "Hoàng Văn E",
      email: "vane@gmail.com",
      status: "active",
    },
  ];

  return (
    <Table columns={columns} dataSource={dataSource} pagination={{ pageSize: 10 }}/>
  );
}

export default Bai3;