import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Suspense } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMenu } from "@/api/users";
import { useEffect, useState } from "react";
import routes from "./router";
import { setMenuList } from "./store/modules/authSlice";
import { generateRoutes } from "./utils/generatorRoutes";
function App() {
  const [routerss, setRouterss] = useState<any>();
  const dispatch = useDispatch();
  const { token } = useSelector((state: any) => state.authSlice);
  useEffect(() => {
    async function loadData() {
      const { data } = await getMenu();
      if (data.length) {
        dispatch(setMenuList(data));
        const routers = generateRoutes(data);
        const myRoutes = [...routes];
        myRoutes[0].children = routers;
        myRoutes[0].children[0].index = true;
        const router = createBrowserRouter(myRoutes);
        setRouterss(router);
      } else {
        const router = createBrowserRouter(routes);
        setRouterss(router);
      }
    }
    loadData();
  }, [token]);
  if (routerss) {
    return (
      <div className="App">
        <Suspense fallback={<div>加载中...</div>}>
          <RouterProvider router={routerss}></RouterProvider>
        </Suspense>
      </div>
    );
  } else {
    return <div>shabi</div>;
  }
}

export default App;
