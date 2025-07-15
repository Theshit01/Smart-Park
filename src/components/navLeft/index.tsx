import icons from "./iconList";
import { Menu } from "antd";
import { getMenu } from "@/api/users";
import logo from "@/assets/logo.png";
import "./index.scss";
import { useState, useEffect } from "react";

interface MenuItem {
  label: string;
  key: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

interface MenuItemFormData {
  label: string;
  key: string;
  icon: string;
  children?: MenuItemFormData[];
}

const NavLeft = () => {
  const [menuData, setMenuData] = useState<MenuItem[]>([]);
  function mapMenuItems(items: MenuItemFormData[]): any {
    return items.map((item: MenuItemFormData) => ({
      label: item.label,
      key: item.key,
      icon: icons[item.icon],
      children: item.children ? mapMenuItems(item.children) : null,
    }));
  }

  async function configMenu() {
    const { data } = await getMenu();
    setMenuData(mapMenuItems(data));
  }

  useEffect(() => {
    configMenu();
  }, []);
  return (
    <div className="navLeft">
      <div className="logo">
        <img src={logo} alt="" width={18} />
        <h1>朋远智慧园区</h1>
      </div>
      <Menu
        defaultSelectedKeys={["/dashboard"]}
        defaultOpenKeys={["sub1"]}
        mode="inline"
        theme="dark"
        items={menuData}
      />
    </div>
  );
};

export default NavLeft;
