import { asyncRoutes, constantRoutes} from '@/router/index.js'

const state = {
    routes: [],
}
const mutations = {
    setRoutes(state, routes) {
        state.routes = routes
    }
}
const actions = {
    genRoutes({ commit }, permissions) {
        return new Promise((resolve) => {
            const accessedRoutes = filterAsyncRoutes(asyncRoutes, permissions)
            commit('setRoutes', constantRoutes.concat(accessedRoutes))
            resolve(accessedRoutes)
        })
    }
}

function filterAsyncRoutes(asyncRoutes, permissions) {
    const res = []
    asyncRoutes.forEach(route => {
        const tmp = { ...route }
        if (permissions.includes(tmp.meta.permission)) {
            if (tmp.children) {
                tmp.children = filterAsyncRoutes(tmp.children, permissions)
            }
            res.push(tmp)
        }
    })
    return res
}

export default {
    namespaced: true,
    state,
    mutations,
    actions
}
