import { post } from "@/utils/http/request";

interface SearchType {
  page: number;
  pageSize: number;
  companyName: string;
  contact: string;
  phone: string;
}

export function getUserList(data: SearchType) {
  return post("/userList", data);
}
