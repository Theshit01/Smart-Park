import Mock from "mockjs";

Mock.setup({
  timeout: "200-600",
});
Mock.mock("https://www.demo.com/login", "post", (options: any) => {
  const { username, password } = JSON.parse(options.body);
  if (username === "admin" && password === "admin123123") {
    return {
      code: 200,
      message: "登陆成功",
      data: {
        username: "admin",
        token: "sdwrtjrskws54etkxfi",
      },
    };
  } else if (username === "manager" && password === "manager123123") {
    return {
      code: 200,
      message: "登陆成功",
      data: {
        username: "manager",
        token: "sdwrtjrskw1446s54etkxfi",
      },
    };
  } else if (username === "user" && password === "user123123") {
    return {
      code: 200,
      message: "登陆成功",
      data: {
        username: "user",
        token: "sdwrtjrsgwhw55kws54etkxfi",
      },
    };
  } else {
    return {
      code: 401,
      message: "用户名或密码错误",
      data: "",
    };
  }
});
