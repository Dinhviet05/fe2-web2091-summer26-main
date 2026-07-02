import { Button, Space, Table } from "antd";

function Bai2() {
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Product Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `${price.toLocaleString()} VNĐ`,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Action",
      key: "action",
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
      name: "Laptop Dell",
      price: 20000000,
      category: "Laptop",
    },
    {
      key: 2,
      id: 2,
      name: "iPhone 15",
      price: 25000000,
      category: "Phone",
    },
    {
      key: 3,
      id: 3,
      name: "iPad Air",
      price: 18000000,
      category: "Tablet",
    },
    {
      key: 4,
      id: 4,
      name: "Samsung Galaxy S25",
      price: 22000000,
      category: "Phone",
    },
    {
      key: 5,
      id: 5,
      name: "MacBook Air M3",
      price: 32000000,
      category: "Laptop",
    },
  ];

  return (
    <Table columns={columns} dataSource={dataSource} pagination={{ pageSize: 3 }}/>
  );
}

export default Bai2;