import { componentMap } from "@/router/routerMap";
import { RouteObject } from "react-router-dom";

interface MenuType {
  icon: string;
  key: string;
  label: string;
  children?: MenuType[];
}

export function generateRoutes(menu: MenuType[]): RouteObject[] {
  return menu.map((item: MenuType) => {
    let routesObj: RouteObject = {
      path: item.key,
      element: item.children ? null : componentMap[item.key],
    };
    if (item.children) {
      routesObj.children = generateRoutes(item.children);
    }
    return routesObj;
  });
}
