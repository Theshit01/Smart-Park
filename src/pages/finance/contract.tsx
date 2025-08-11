import { Card, Row, Col, Button, Table, Input, Tag, Pagination } from "antd";
import React, { useEffect, useState } from "react";
import type { TableProps, PaginationProps } from "antd";
import { getContractList } from "@/api/contract";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  setContractList,
  setTotal,
  setFormParams,
  setCurrent,
  setSize,
} from "@/store/modules/contractSlice";
import { useSearchParams } from "react-router-dom";
interface FormDataType {
  contractNo?: string;
  person?: string;
  tel?: string;
}

interface DataType {
  key: string;
  contractNo: string;
  type: string;
  name: string;
  startDate: string;
  endDate: string;
  jia: string;
  yi: string;
  status: string;
}

const Contract = () => {
  const [formData, setFormData] = useState<FormDataType>({
    contractNo: "",
    person: "",
    tel: "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchParams] = useSearchParams();
  const isReturn = searchParams.get("return");
  const { contractList, total, formParams, current, size } = useSelector(
    (state: any) => state.contractSlice
  );
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    dispatch(setFormParams({ ...formData, [name]: value }));
  };
  const onChange: PaginationProps["onChange"] = (page, pageSize) => {
    setPage(page);
    setPageSize(pageSize);
    dispatch(setCurrent(page));
    dispatch(setSize(pageSize));
    loadData(page, pageSize);
  };
  const loadData = async (page: number, pageSize: number) => {
    setLoading(true);
    const {
      data: { list, total },
    } = await getContractList({ ...formData, page, pageSize });
    setLoading(false);
    dispatch(setContractList(list));
    dispatch(setTotal(total));
  };

  // 查看详情
  const detail = (contractNo: string) => {
    navigate("/finance/surrender?contractNo=" + contractNo);
  };

  // 重置
  const reset = () => {
    setFormData({
      contractNo: "",
      person: "",
      tel: "",
    });
    setPage(1);
    setPageSize(10);
    loadData(1, 10);
  };
  useEffect(() => {
    if (!isReturn || !contractList.length) {
      loadData(page, pageSize);
    }
    if (isReturn) {
      setPage(current);
      setPageSize(size);
      setFormData(formParams);
    }
  }, []);
  const columns: TableProps<DataType>["columns"] = [
    {
      title: "NO.",
      key: "index",
      render: (value, record, index) => index + 1,
    },
    {
      title: "合同编号",
      dataIndex: "contractNo",
      key: "contractNo",
    },
    {
      title: "合同类别",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "合同名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "合同开始日期",
      dataIndex: "startDate",
      key: "startDate",
    },
    {
      title: "合同结束日期",
      dataIndex: "endDate",
      key: "endDate",
    },
    {
      title: "甲方",
      dataIndex: "jia",
      key: "jia",
    },
    {
      title: "乙方",
      dataIndex: "yi",
      key: "yi",
    },
    {
      title: "审批状态",
      dataIndex: "status",
      key: "status",
      render: (value) => {
        if (value === "1") {
          return <Tag>未审批</Tag>;
        } else if (value === "2") {
          return <Tag color="green">审批通过</Tag>;
        } else {
          return <Tag color="red">审批拒绝</Tag>;
        }
      },
    },
    {
      title: "操作",
      key: "operate",
      render: (value, record) => (
        <Button
          type="primary"
          size="small"
          onClick={() => detail(record.contractNo)}
        >
          查看详情
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Card className="search">
        <Row gutter={16}>
          <Col span={7}>
            <p>合同编号：</p>
            <Input
              name="contractNo"
              value={formData.contractNo}
              onChange={handleChange}
            />
          </Col>
          <Col span={7}>
            <p>联系人：</p>
            <Input
              name="person"
              value={formData.person}
              onChange={handleChange}
            />
          </Col>
          <Col span={7}>
            <p>手机号：</p>
            <Input name="tel" value={formData.tel} onChange={handleChange} />
          </Col>
          <Col span={3}>
            <Button
              type="primary"
              className="mr"
              onClick={() => loadData(page, pageSize)}
            >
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
          dataSource={contractList}
          rowKey={(record) => record.contractNo}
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

export default Contract;
