import Cookies from 'js-cookie'

const TOKEN_KEY = 'Z-Token'
// const USER_INFO_KEY = 'Z-User-Info'

// export function setLocalUserInfo(userInfo){
//     return Cookies.set(USER_INFO_KEY, JSON.stringify(userInfo))
// }
//
// export function getLocalUserInfo(){
//     if(Cookies.get(USER_INFO_KEY)){
//         return JSON.parse(Cookies.get(USER_INFO_KEY))
//     }
//   return null
// }

export function getToken() {
  return Cookies.get(TOKEN_KEY)
}

export function setToken(token) {
  return Cookies.set(TOKEN_KEY, token)
}

export function removeToken() {
  return Cookies.remove(TOKEN_KEY)
}
