import { post, get } from "@/utils/http/request";
import { DataType } from "@/pages/users/interface";

interface LoginData {
  username: string;
  password: string;
}

interface SearchData {
  accountName: string;
}

export function login(data: LoginData) {
  return post("/login", data);
}
export function getMenu() {
  return get("/menu");
}

export function delUser(id: string) {
  return post("/delUser", id);
}

export function editUser(data: DataType) {
  return post("/editUser", data);
}

export function getAccountList(data: SearchData) {
  return post("/accountList", data);
}
