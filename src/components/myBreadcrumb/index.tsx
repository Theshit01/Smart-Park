import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Breadcrumb } from "antd";

interface MenuItem {
  key: string;
  label: string;
  children?: MenuItem[];
}

function findBreadCrumbPath(path: string, menuItem: MenuItem[]): string[] {
  let pathSegments: string[] = [];
  function findPath(cunrentPath: string, items: MenuItem[]) {
    for (let item of items) {
      if (cunrentPath.startsWith(item.key)) {
        pathSegments.push(item.label);
        if (item.children) {
          findPath(cunrentPath, item.children);
        }
        break;
      }
    }
    return pathSegments;
  }
  return findPath(path, menuItem);
}

const MyBreadCrumb = () => {
  const location = useLocation();
  const { menuList } = useSelector((state: any) => state.authSlice);
  const breadCrumbData = findBreadCrumbPath(location.pathname, menuList);
  const breadcrumbItems = breadCrumbData.map((item) => ({ title: item }));
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} className="mt" />
    </div>
  );
};

export default MyBreadCrumb;
