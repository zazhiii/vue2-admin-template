import Vue from 'vue'
import VueRouter from 'vue-router'
import {getToken} from "@/utils/storage";
import store from "@/store";

Vue.use(VueRouter)

// 所有人可访问的静态路由
export const constantRoutes = [
    {
        path: '/login',
        component: () => import('@/views/login/index.vue'),
        hidden: true
    }, {
        path: '/',
        redirect: '/dashboard',
        component: () => import('@/views/layout/index.vue'),
        children: [{
            path: 'dashboard',
            name: 'dashboard',
            component: () => import('@/views/dashboard/index.vue'),
            meta: {title: 'Dashboard', icon: 'dashboard'}
        }]
    }]

// 需要根据用户权限动态加载的路由
export const asyncRoutes = []

const router = new VueRouter({
    mode: 'history',
    routes: constantRoutes
})

router.beforeEach(async (to, from, next) => {
    if (getToken()) {
        if (to.path === '/login') {
            next({path: '/'})
        } else {
            const hasPermissions = store.state.user.permissions && store.state.user.permissions.length > 0
            if (hasPermissions) {
                next()
            } else {
                // 获取用户权限信息
                const {permissions} = await store.dispatch('user/getUserInfo')
                // 根据用户权限信息生成可访问路由
                const accessedRoutes = await store.dispatch('permission/genRoutes', permissions)
                if (accessedRoutes.length > 0) {
                    router.addRoutes(accessedRoutes)
                }
                // next({...to, replace: true})
                next()
            }
        }
    } else {
        if (to.path !== '/login') {
            next(`/login`)
        } else {
            next()
        }
    }
})

export default router
