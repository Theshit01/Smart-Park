// 所拥有的权限，当前按钮需要的权限
function withPermissions(
  requirePermissions: string[],
  userPermissions: string[]
): (Component: React.FC) => React.FC {
  return function (Component: React.FC) {
    return function (props: any): React.ReactElement | null {
      const hasPermission: boolean = requirePermissions.every((item) =>
        userPermissions.includes(item)
      );
      if (!hasPermission) {
        return null;
      }
      return <Component {...props} />;
    };
  };
}

export default withPermissions;
