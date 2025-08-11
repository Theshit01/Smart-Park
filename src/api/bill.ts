import { post } from "@/utils/http/request";

interface SearchData {
  page: number;
  pageSize: number;
  no: string;
  status: string;
  startDate?: string;
  endDate?: string;
}

export function getBillList(data: SearchData) {
  return post("/billList", data);
}
