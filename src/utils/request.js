import axios from 'axios'
import {Message} from 'element-ui'
// import store from '@/store'
import {getToken} from '@/utils/storage'
// import router from "@/router";

// 创建一个 Axios 实例
const service = axios.create({
    baseURL: process.env.VUE_APP_BASE_API, timeout: 5000
})

// 请求拦截器
service.interceptors.request.use(config => {

    // 请求头携带 token
    if (getToken()) {
        config.headers['Authorization'] = getToken()
    }

    return config
}, error => {
    console.log(error)
    Message.error("请求失败")
    return Promise.reject(error)
})

// 响应拦截器
service.interceptors.response.use(response => {
    const res = response.data

    // 业务错误处理
    if (res.code != 1) {
        Message.error(res.msg || 'Error')
        return Promise.reject(res.message)
    }

    return res
}, error => {
    console.log('err' + error) // for debug
    Message({
        message: error.message, type: 'error', duration: 5 * 1000
    })

    // // 未登录，跳转登录页
    // if (error.response.status == 401) {
    //     router.push('/login')
    // }
    return Promise.reject(error)
})

export default service
