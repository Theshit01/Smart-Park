import {
  Card,
  Col,
  Row,
  Input,
  Tag,
  Table,
  Pagination,
  Statistic,
  DatePicker,
  Select,
  Button,
} from "antd";
import { DownloadOutlined, DeleteOutlined } from "@ant-design/icons";
import type { TableProps, PaginationProps } from "antd";
import { getBillList } from "@/api/bill";
import { useEffect, useMemo, useState } from "react";
import { exportToExcel } from "@/utils/exportToexcel";
const { RangePicker } = DatePicker;

interface DataType {
  key?: string;
  accountNo: string;
  status?: string;
  roomNo?: string;
  carNo?: string;
  tel?: string;
  costName1?: string;
  costName2?: string;
  costName3?: string;
  startDate?: string;
  endDate?: string;
  perferentail?: string;
  money?: string;
  pay?: string;
}
interface SearchType {
  date: string[];
  no: string;
  status: string;
  page: number;
  pageSize: number;
}

const Bill = () => {
  const [dataList, setDataList] = useState<DataType[]>([]);
  const [formData, setFormData] = useState<SearchType>({
    date: [],
    no: "",
    status: "",
    page: 1,
    pageSize: 10,
  });
  const [page, setPage] = useState<number>(1);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRows, setSelectRows] = useState<any>({ accountNo: "" });
  const [pageSize, setPageSize] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const columns: TableProps<DataType>["columns"] = [
    {
      key: "index",
      title: "No.",
      width: 100,
      render: (value, record, index) => index + 1,
      fixed: "left",
    },
    {
      title: "账单号",
      dataIndex: "accountNo",
      key: "accountNo",
      width: 150,
    },
    {
      title: "缴费状态",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (value) => {
        if (value === "1") {
          return <Tag color="green">已缴费</Tag>;
        } else {
          return <Tag color="red">未缴费</Tag>;
        }
      },
    },
    {
      title: "房屋号",
      dataIndex: "roomNo",
      key: "roomNo",
      width: 100,
    },
    {
      title: "车位号",
      dataIndex: "carNo",
      key: "carNo",
      width: 100,
    },
    {
      title: "手机号",
      dataIndex: "tel",
      key: "tel",
      width: 150,
    },
    {
      title: "物业费（年）",
      dataIndex: "costName1",
      key: "costName1",
      width: 150,
    },
    {
      title: "车位费",
      dataIndex: "costName2",
      key: "costName2",
      width: 150,
    },
    {
      title: "房屋租金",
      dataIndex: "costName3",
      key: "costName3",
      width: 150,
    },
    {
      title: "开始时间",
      dataIndex: "startDate",
      key: "startDate",
      width: 150,
    },
    {
      title: "结束时间",
      dataIndex: "endDate",
      key: "endDate",
      width: 150,
    },
    {
      title: "优惠金额",
      dataIndex: "perferentail",
      key: "perferentail",
      width: 150,
    },
    {
      title: "合计应收金额",
      dataIndex: "money",
      key: "money",
      width: 150,
    },
    {
      title: "支付方式",
      dataIndex: "pay",
      key: "pay",
      width: 100,
    },
    {
      title: "操作",
      key: "operate",
      width: 230,
      fixed: "right",
      render: (value, record, index) => {
        return (
          <>
            <Button type="primary" size="small">
              打印
            </Button>
            <Button type="primary" size="small" className="ml mr" danger>
              账单作废
            </Button>
            <Button type="primary" size="small">
              退费
            </Button>
          </>
        );
      },
    },
  ];
  const disabled = useMemo(() => {
    return selectedRowKeys.length ? false : true;
  }, [selectedRowKeys]);
  const onSelectChange = (
    newSelectedRowKeys: React.Key[],
    selectedRows: any
  ) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectRows(selectedRows);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  const handleChange = (date: any, dateString: any) => {
    setFormData((prevState) => ({
      ...prevState,
      date: dateString,
    }));
  };
  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      no: value,
    }));
  };
  const handleChangeSelect = (value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      status: value,
    }));
  };
  const header = [
    "accountNo",
    "status",
    "roomNo",
    "carNo",
    "tel",
    "costName1",
    "costName2",
    "costName3",
    "startDate",
    "endDate",
    "preferential",
    "money",
    "pay",
  ];
  const loadData = async () => {
    setLoading(true);
    const {
      data: { list, total },
    } = await getBillList({
      page,
      pageSize,
      startDate: formData.date[0],
      endDate: formData.date[1],
      no: formData.no,
      status: formData.status,
    });
    setLoading(false);
    setDataList(list);
    setTotal(total);
  };
  useEffect(() => {
    loadData();
  }, [page, pageSize]);
  const onChange: PaginationProps["onChange"] = (page, pageSize) => {
    setPage(page);
    setPageSize(pageSize);
  };
  return (
    <div>
      <Card>
        <Row gutter={16}>
          <Col span={6}>
            <Statistic title="应收账单金额" value={16876.38} />
          </Col>
          <Col span={6}>
            <Statistic title="已缴账单金额" value={6952.0} />
          </Col>
          <Col span={6}>
            <Statistic title="已退账单金额" value={2355.23} />
          </Col>
          <Col span={6}>
            <Statistic title="未交账单金额" value={9962.0} />
          </Col>
        </Row>
      </Card>
      <Card className="mt search">
        <Row gutter={16}>
          <Col span={6}>
            <p>账单日期：</p>
            <RangePicker onChange={handleChange} />
          </Col>
          <Col span={6}>
            <p>房/车号：</p>
            <Input
              placeholder="请输入房间号或车牌号"
              value={formData.no}
              onChange={handleChangeInput}
            />
          </Col>
          <Col span={6}>
            <p>缴费情况：</p>
            <Select
              options={[
                { value: "1", label: "全部" },
                { value: "2", label: "已缴纳" },
                { value: "3", label: "未缴纳" },
              ]}
              style={{ width: "100%" }}
              onChange={handleChangeSelect}
            ></Select>
          </Col>
          <Col span={6}>
            <Button type="primary" className="mr" onClick={loadData}>
              查询
            </Button>
            <Button>重置</Button>
          </Col>
        </Row>
      </Card>
      <Card className="mt">
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={() => exportToExcel(selectedRows, header)}
          disabled={disabled}
        >
          导出为excel
        </Button>
        <Button
          className="ml"
          danger
          type="primary"
          disabled={disabled}
          icon={<DeleteOutlined />}
        >
          批量作废
        </Button>
      </Card>
      <Card className="mt">
        <Table
          columns={columns}
          dataSource={dataList}
          pagination={false}
          scroll={{ x: 1200 }}
          loading={loading}
          rowKey={(record) => record.accountNo}
          rowSelection={rowSelection}
        />
        <Pagination
          showQuickJumper
          current={page}
          pageSize={pageSize}
          onChange={onChange}
          total={total}
          className="mt fr"
        />
      </Card>
    </div>
  );
};

export default Bill;
