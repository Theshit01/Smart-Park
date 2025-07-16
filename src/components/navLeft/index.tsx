import icons from "./iconList";
import { Menu } from "antd";
import logo from "@/assets/logo.png";
import "./index.scss";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";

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
  const navigate = useNavigate();
  const { menuList } = useSelector((state: any) => state.authSlice);
  const [menuData, setMenuData] = useState<MenuItem[]>([]);
  const location = useLocation();
  function mapMenuItems(items: MenuItemFormData[]): any {
    return items.map((item: MenuItemFormData) => ({
      label: item.label,
      key: item.key,
      icon: icons[item.icon],
      children: item.children ? mapMenuItems(item.children) : null,
    }));
  }

  async function configMenu() {
    setMenuData(mapMenuItems(menuList));
  }
  const handleClick = ({ key }: { key: string }) => {
    navigate(key);
  };
  useEffect(() => {
    configMenu();
  }, [menuList]);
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
        selectedKeys={[location.pathname]}
        onClick={handleClick}
        items={menuData}
      />
    </div>
  );
};

export default NavLeft;
