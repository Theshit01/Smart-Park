import { Col, Row, Card, Input, Button, Table, Pagination } from "antd";
import type { TableProps, PaginationProps } from "antd";
import type { DataType } from "./interface";
import { useState, useEffect } from "react";
import { getUserList } from "@/api/userList";

const columns: TableProps<DataType>["columns"] = [
  {
    title: "NO.",
    key: "index",
    render(value, record, index) {
      return index + 1;
    },
  },
  {
    title: "客户名称",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "经营状态 ",
    dataIndex: "status",
    key: "status",
  },
  {
    title: "联系电话",
    dataIndex: "tel",
    key: "tel",
  },
  {
    title: "所属行业",
    dataIndex: "business",
    key: "business",
  },
  {
    title: "邮箱",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "同一信用代码",
    dataIndex: "creditCode",
    key: "creditCode",
  },
  {
    title: "工商注册号",
    dataIndex: "industryNum",
    key: "industryNum",
  },
  {
    title: "组织机构代码",
    dataIndex: "organizationCode",
    key: "organizationCode",
  },
  {
    title: "法人名",
    dataIndex: "legalPerson",
    key: "legalPerson",
  },
  {
    title: "操作",
    key: "loperate",
    render(value, record, index) {
      return (
        <>
          <Button type="primary" className="mr" size="small">
            编辑
          </Button>
          <Button type="primary" danger size="small">
            删除
          </Button>
        </>
      );
    },
  },
];

interface searchType {
  companyName: string;
  contact: string;
  phone: string;
}

const UserList = () => {
  const [dataList, setDataList] = useState<DataType[]>([]);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>();
  const [formData, setFormData] = useState<searchType>({
    companyName: "",
    contact: "",
    phone: "",
  });
  const loadData = async () => {
    setLoading(true);
    const {
      data: { list, total },
    } = await getUserList({ ...formData, page, pageSize });
    setTotal(total);
    setDataList(list);
    setLoading(false);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  useEffect(() => {
    loadData();
  }, [page, pageSize]);
  const onChange = (selectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange,
  };
  const pageChange: PaginationProps["onChange"] = (pageNumber, pageSize) => {
    setPage(pageNumber);
    setPageSize(pageSize);
  };
  return (
    <div className="user">
      <Card className="search">
        <Row gutter={16}>
          <Col span={7}>
            <p>企业名称：</p>
            <Input
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
            />
          </Col>
          <Col span={7}>
            <p>联系人：</p>
            <Input
              name="contact"
              value={formData.contact}
              onChange={handleChange}
            />
          </Col>
          <Col span={7}>
            <p>联系电话：</p>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </Col>
          <Col span={3}>
            <Button type="primary">查询</Button>
            <Button className="ml">重置</Button>
          </Col>
        </Row>
      </Card>
      <Card className="mt tr">
        <Button type="primary">新增企业</Button>
        <Button danger type="primary" className="ml">
          批量删除
        </Button>
      </Card>
      <Table
        columns={columns}
        dataSource={dataList}
        rowKey={(record) => record.id}
        loading={loading}
        rowSelection={rowSelection}
        pagination={false}
      />
      <Pagination
        className="mt fr"
        total={total}
        showSizeChanger
        showQuickJumper
        showTotal={(total) => `共 ${total} 条`}
        onChange={pageChange}
      />
    </div>
  );
};

export default UserList;
