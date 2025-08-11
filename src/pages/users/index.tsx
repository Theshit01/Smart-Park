import {
  Col,
  Row,
  Card,
  Input,
  Button,
  Table,
  Pagination,
  Tag,
  Popconfirm,
  message,
} from "antd";
import { type TableProps, type PaginationProps } from "antd";
import type { DataType } from "./interface";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import UserForm from "./userForm";
import { getUserList } from "@/api/userList";
import { delUser } from "@/api/users";
import { useDispatch } from "react-redux";
import { setUserData, resetUserData } from "@/store/modules/userSlice";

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
  const dispatch = useDispatch();
  // 新增/编辑用户表单
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  // 弹窗title
  const [modalTitle, setModalTitle] = useState<string>("");
  // 禁用批量删除按钮
  const isDisabled = useMemo(
    () => (selectedRowKeys?.length ? false : true),
    [selectedRowKeys]
  );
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
      render(value) {
        if (value === "1") {
          return <Tag color="green">经营中</Tag>;
        } else if (value === "2") {
          return <Tag color="#f50">暂停营业</Tag>;
        } else {
          return <Tag color="red">已关闭</Tag>;
        }
      },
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
            <Button
              type="primary"
              onClick={() => edit(record)}
              className="mr"
              size="small"
            >
              编辑
            </Button>
            <Popconfirm
              title="删除"
              description="您确定要删除吗?"
              okText="确认"
              cancelText="取消"
              onConfirm={() => onConfirm(record.id)}
            >
              <Button type="primary" danger size="small">
                删除
              </Button>
            </Popconfirm>
          </>
        );
      },
    },
  ];
  // 编辑用户
  const edit = (record: DataType) => {
    // 将选中的用户数据存入redux
    dispatch(setUserData(record));
    setIsModalOpen(true);
    setModalTitle("编辑用户");
  };
  const onConfirm = async (id: string) => {
    const data = await delUser(id);
    console.log(data);
    message.success("删除成功");
    loadData();
  };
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

  const reset = () => {
    setFormData({
      companyName: "",
      contact: "",
      phone: "",
    });
    setSelectedRowKeys([]);
    setPage(1);
    setPageSize(10);
    loadData();
  };
  // 批量删除
  const batchDelete = async () => {
    loadData();
  };
  // 模态框取消
  const handleCancel = useCallback(() => {
    setIsModalOpen(false);
  }, []);
  // 新增企业
  const add = () => {
    setIsModalOpen(true);
    setModalTitle("新增企业");
    // 重置redux中的用户数据
    dispatch(resetUserData());
  };
  return (
    <div className="user">
      <MyUserForm
        isModalOpen={isModalOpen}
        modalTitle={modalTitle}
        handleCancel={handleCancel}
        loadData={loadData}
      />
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
            <Button onClick={loadData} type="primary">
              查询
            </Button>
            <Button onClick={reset} className="ml">
              重置
            </Button>
          </Col>
        </Row>
      </Card>
      <Card className="mt tr">
        <Button type="primary" onClick={add}>
          新增企业
        </Button>

        <Button
          danger
          type="primary"
          onClick={batchDelete}
          disabled={isDisabled}
          className="ml"
        >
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
        current={page}
        pageSize={pageSize}
        showSizeChanger
        showQuickJumper
        showTotal={(total) => `共 ${total} 条`}
        onChange={pageChange}
      />
    </div>
  );
};
const MyUserForm = React.memo(UserForm);
export default UserList;
