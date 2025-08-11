import { Card, Row, Col, Table, Input, Button, Tag } from "antd";
import type { TableProps } from "antd";

interface DataType {
  key: string;
  orderNo: string;
  name: string;
  tel: string;
  address: string;
  description: string;
  status: string;
  time: string;
}
const columns: TableProps<DataType>["columns"] = [
  {
    title: "No.",
    key: "index",
    render: (text, record, index) => index + 1,
  },
  {
    title: "维修单号",
    dataIndex: "orderNo",
    key: "orderNo",
  },
  {
    title: "报修人",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "报修人电话",
    dataIndex: "tel",
    key: "tel",
  },
  {
    title: "报修地址",
    dataIndex: "address",
    key: "address",
  },
  {
    title: "故障描述",
    dataIndex: "description",
    key: "description",
  },
  {
    title: "维修状态",
    dataIndex: "status",
    key: "status",
    render: (value) => {
      if (value === "1") {
        return <Tag color="#f50">待维修</Tag>;
      } else if (value === "2") {
        return <Tag color="#2db7f5">维修中</Tag>;
      } else {
        return <Tag color="green">已完成</Tag>;
      }
    },
  },
  {
    title: "报修时间",
    dataIndex: "time",
    key: "time",
  },
  {
    title: "操作",
    dataIndex: "operate",
    key: "operate",
    render: (value, record) => {
      if (record.status === "1") {
        return (
          <>
            <Button type="primary" size="small">
              指派
            </Button>
          </>
        );
      } else if (record.status === "2") {
        return (
          <>
            <Button size="small" disabled style={{ border: "none" }}>
              维修中...
            </Button>
          </>
        );
      } else {
        return (
          <Button type="primary" size="small">
            完成
          </Button>
        );
      }
    },
  },
];
const data: DataType[] = [
  {
    key: "1",
    orderNo: "BX1236984",
    name: "刘宽",
    tel: "13498765432",
    address: "A2幢写字楼502",
    description: "空调制冷问题,间断性制冷，且制冷效果不佳",
    status: "1",
    time: "2024-05-30 13:37",
  },
  {
    key: "2",
    orderNo: "BX1236984",
    name: "刘宽",
    tel: "13498765432",
    address: "A2幢写字楼502",
    description: "空调制冷问题,间断性制冷，且制冷效果不佳",
    status: "2",
    time: "2024-05-30 13:37",
  },
  {
    key: "3",
    orderNo: "BX1236984",
    name: "刘宽",
    tel: "13498765432",
    address: "A2幢写字楼502",
    description: "空调制冷问题,间断性制冷，且制冷效果不佳",
    status: "3",
    time: "2024-05-30 13:37",
  },
  {
    key: "4",
    orderNo: "BX1236984",
    name: "刘宽",
    tel: "13498765432",
    address: "A2幢写字楼502",
    description: "空调制冷问题,间断性制冷，且制冷效果不佳",
    status: "1",
    time: "2024-05-30 13:37",
  },
  {
    key: "5",
    orderNo: "BX1236984",
    name: "刘宽",
    tel: "13498765432",
    address: "A2幢写字楼502",
    description: "空调制冷问题,间断性制冷，且制冷效果不佳",
    status: "3",
    time: "2024-05-30 13:37",
  },
  {
    key: "6",
    orderNo: "BX1236984",
    name: "刘宽",
    tel: "13498765432",
    address: "A2幢写字楼502",
    description: "空调制冷问题,间断性制冷，且制冷效果不佳",
    status: "2",
    time: "2024-05-30 13:37",
  },
];
const Repair = () => {
  return (
    <div>
      <Card>
        <Row gutter={16}>
          <Col span={8}>
            <Input placeholder="请输入车牌号、手机号或联系人" />
          </Col>
          <Col span={8}>
            <Button type="primary" className="ml ">
              查询
            </Button>
          </Col>
        </Row>
      </Card>
      <Card className="mt">
        <Table columns={columns} dataSource={data} />
      </Card>
    </div>
  );
};

export default Repair;
