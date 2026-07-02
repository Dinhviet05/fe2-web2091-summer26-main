import { Button,  Space,  Table } from "antd";
function Bai1(){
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
                title: "Age",
                dataIndex: "age",
            },
              {
                title: "Major",
                dataIndex: "major",
            },
            //    {
            //     title: "Avatar",
            //     dataIndex: "avatar",
            //     render: (avatar: string) => <img src={avatar} width={100} height={100} />,
            // },

            // {
            //     title: "Status",
            //     render: () => (
            //         <>
            //             <Button type="primary">Active</Button>

            //             <Button type="primary" danger>Inactive</Button>
            //         </>
            //     ),
            // },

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
                name: "viet",
                age: 20,
                major: "IT",
                // avatar: "https://picsum.photos/id/1/200/300",
            },
              {
                key: 2,
                id: 2,
                name: "viet2",
                age: 21,
                major: "Business",
                // avatar: "https://picsum.photos/id/2/200/300",
            },
             {
                key: 3,
                id: 3,
                name: "viet3",
                age: 22,
                major: "Design",
                // avatar: "https://picsum.photos/id/3/200/300",
            }
        ];
       return <Table columns={columns} dataSource={dataSource} pagination={{ pageSize: 3 }} />;
    
}
export default Bai1;    