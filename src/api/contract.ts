import { post } from "@/utils/http/request";

interface ContractListParams {
  contractNo?: string;
  person?: string;
  tel?: string;
  page?: number;
  pageSize?: number;
}

export const getContractList = (data: ContractListParams) => {
  return post("/contractList", data);
};
