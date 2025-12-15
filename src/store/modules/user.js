import {getToken} from "@/utils/storage";
import {getUserInfo} from "@/api/user";

const state = {
    token: getToken(),
    username: '',
    email: '',
    avatar: '',
    permissions: []
}

const mutations = {
    setToken(state, token) {
        state.token = token
    },
    setUserInfo(state, {username, email, avatar, permissions}) {
        state.username = username;
        state.email = email;
        state.avatar = avatar;
        state.permissions = permissions;
    }
}

const actions = {
    getUserInfo({commit}) {
        return new Promise((resolve, reject) => {
            getUserInfo().then(response => {
                const {data} = response
                commit("setUserInfo", data);
                resolve(data);
            }).catch(error => {
                reject(error);
            })
        })
    }
}

const getters = {}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
}
