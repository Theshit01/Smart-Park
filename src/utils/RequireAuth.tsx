import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import React from "react";

interface IProps {
  allowed: boolean;
  redirectTo: string;
  children: React.ReactNode;
}

function RequireAuth({ allowed, redirectTo, children }: IProps) {
  const { token } = useSelector((state: any) => state.authSlice);
  const isLogin: boolean = !!token;

  if (allowed && !isLogin) {
    // 需要登录但没登录
    return <Navigate to={redirectTo} replace />;
  }
  if (!allowed && isLogin) {
    // 情况2：不需要登录访问的页面，但已经登录了（如 login 页）
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}

export default RequireAuth;
