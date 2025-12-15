import request from "@/utils/request";

// 用户登录
export function login(loginForm) {
    return request.post("/login", loginForm)
}

// 获取用户信息
export function getUserInfo() {
    return request.get("/user/info")
}

// 用户登出
export function logout() {
    return request.post("/logout")
}
