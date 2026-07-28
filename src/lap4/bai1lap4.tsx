import { Table, Image, Spin, Button } from "antd";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
const Bai1lap4   = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["stories"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/stories");
      return res.data;
    },
  });


  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/stories/${id}`);
      alert("Xóa thành công!");
      refetch();
    } catch (error) {
      alert("Xóa thất bại!");
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Ảnh",
      dataIndex: "image",
      render: (url: string) => <Image src={url} width={60} />,
    },
    {
      title: "Tên truyện",
      dataIndex: "title",
    },
    {
      title: "Tác giả",
      dataIndex: "author",
    },
    {
      title: "Mô tả",
      dataIndex: "description",
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      render: (date: string) =>
        new Date(date).toLocaleDateString("vi-VN"),
    },
    {
      title: ""
    },
    {
      title: "Action",
      render: (record: any) => (
        <>
        <Button danger>
           <Link to={`/edit/${record.id}`}>Edit</Link>
        </Button>
        <Button danger onClick={() => handleDelete(record.id)}>Xóa</Button>
        </>
      ),
    },
  ];

  if (isLoading) return <Spin size="large" />;

  if (isError) return <p>Lỗi khi tải dữ liệu</p>;

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{
        pageSize: 5,
      }}
    />
  );
};

export default Bai1lap4 ;