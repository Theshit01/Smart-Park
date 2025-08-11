import { post } from "@/utils/http/request";

export function getRoomList(options: string) {
  return post("/roomList", { options });
}
