import { Card, Row, Col, Input, Button, Table, Pagination, Tag } from "antd";
import type { TableProps } from "antd";
import useDataList from "@/hooks/useDataList";
import { getEquipmentList } from "@/api/equipment";
interface SearchType {
  name: string;
  person: string;
}

interface DataType {
  id: number;
  no: string;
  name: string;
  person: string;
  tel: number;
  time: string;
  rest: string;
  status: string;
  last: string;
  type: string;
  from: string;
}

const columns: TableProps<DataType>["columns"] = [
  {
    title: "No.",
    key: "index",
    render: (text, record, index) => index + 1,
  },
  {
    title: "设备名称",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "设备编号",
    dataIndex: "no",
    key: "no",
  },
  {
    title: "负责人",
    dataIndex: "person",
    key: "person",
  },
  {
    title: "负责人电话",
    dataIndex: "tel",
    key: "tel",
  },
  {
    title: "理论寿命",
    dataIndex: "time",
    key: "time",
  },
  {
    title: "剩余寿命",
    dataIndex: "rest",
    key: "rest",
  },
  {
    title: "使用状态",
    dataIndex: "status",
    key: "status",
    render: (text) => {
      if (text === "1") {
        return <Tag color="green">使用中</Tag>;
      } else if (text === "2") {
        return <Tag color="yellow">维护中</Tag>;
      } else {
        return <Tag color="red">已损坏</Tag>;
      }
    },
  },
  {
    title: "最近保养日期",
    dataIndex: "last",
    key: "last",
  },
  {
    title: "规格型号",
    dataIndex: "type",
    key: "type",
  },
  {
    title: "生产厂家",
    dataIndex: "from",
    key: "from",
  },
  {
    title: "操作",
    dataIndex: "operate",
    key: "operate",
    render: () => {
      return (
        <Button type="primary" size="small">
          详细
        </Button>
      );
    },
  },
];
const Equipment = () => {
  const {
    page,
    pageSize,
    dataList,
    total,
    formData,
    loading,
    loadData,
    onChange,
    handleChange,
    reset,
  } = useDataList<SearchType, DataType>(
    { name: "", person: "" },
    getEquipmentList
  );
  return (
    <div>
      <Card>
        <Row gutter={16} className="search">
          <Col span={7}>
            <p>设备名称：</p>
            <Input
              placeholder="请输入设备名称"
              value={formData.name}
              onChange={handleChange}
              name="name"
            />
          </Col>
          <Col span={7}>
            <p>负责人：</p>
            <Input
              placeholder="请输入负责人"
              value={formData.person}
              onChange={handleChange}
              name="person"
            />
          </Col>
          <Col span={3}>
            <Button type="primary" onClick={loadData} className="mr">
              查询
            </Button>
            <Button onClick={reset}>重置</Button>
          </Col>
        </Row>
      </Card>
      <Card className="mt">
        <Table
          columns={columns}
          pagination={false}
          loading={loading}
          rowKey={(record) => record.id}
          dataSource={dataList}
        />
        <Pagination
          className="mt fr"
          showQuickJumper
          defaultCurrent={1}
          total={total}
          onChange={onChange}
          current={page}
          pageSize={pageSize}
        />
      </Card>
    </div>
  );
};

export default Equipment;
