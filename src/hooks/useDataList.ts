import { useState, useEffect } from "react";

type MyFormData = {
  [key: string]: any;
};
interface DataFetcher<T> {
  (args: T & { page: number; pageSize: number }): Promise<any>;
}

function useDataList<T extends MyFormData, U>(
  initialFormData: T,
  dataFetch: DataFetcher<T>
) {
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);
  const [dataList, setDataList] = useState<U[]>([]);
  const [formData, setFormData] = useState<T>(initialFormData);

  const loadData = async () => {
    setLoading(true);
    try {
      const {
        data: { list, total },
      } = await dataFetch({ page, pageSize, ...formData });
      setDataList(list);
      setTotal(total);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadData();
  }, [page, pageSize]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const onChange = (page: number, pageSize: number) => {
    setPage(page);
    setPageSize(pageSize);
  };
  const reset = () => {
    setPage(1);
    setPageSize(10);
    setFormData(initialFormData);
  };
  return {
    page,
    pageSize,
    dataList,
    total,
    formData,
    loading,
    setPage,
    setDataList,
    setFormData,
    setLoading,
    setPageSize,
    setTotal,
    loadData,
    onChange,
    handleChange,
    reset,
  };
}

export default useDataList;
