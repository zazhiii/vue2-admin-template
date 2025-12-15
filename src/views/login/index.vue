<script>
import {login} from "@/api/user";
import {setToken} from "@/utils/storage";

export default {
  name: "LoginView",
  data() {
    return {
      loginForm: {
        username: "zazhi",
        password: "123456"
      },
      loginBtnLoading: false,
    }

  },
  methods: {
    async handleLogin() {
      this.loginBtnLoading = true;
      const {data: token} = await login(this.loginForm);
      this.$store.commit('user/setToken', token); // 保存到vuex
      setToken(token); // 保存到本地存储
      this.loginBtnLoading = false;
      this.$router.push( {path: this.redirect || '/'} );
    }
  }
}
</script>

<template>
  <div class="bg">
    <div class="login-container">
      <el-form :model="loginForm" class="login-form">
        <div class="title"> Login </div>

        <el-form-item prop="username">
          <el-input v-model="loginForm.username" placeholder="用户名" prefix-icon="el-icon-user"></el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input v-model="loginForm.password" placeholder="密码" type="password" prefix-icon="el-icon-question"
                    show-password></el-input>
        </el-form-item>

        <el-button style="width: 100%;" type="primary" @click="handleLogin">登录</el-button>
      </el-form>
    </div>
  </div>
</template>

<style lang="scss" scoped>

.bg {
  width: 100vw;
  height: 100vh;
  background-color: #2d3a4b;
  overflow: hidden;

  .login-container {
    width: 500px;
    margin: 0 auto;
    margin-top: 300px;
    .title {
      font-size: 30px;
      font-weight: bold;
      color: #fff;
      text-align: center;
      margin-bottom: 30px;
    }
  }
}


</style>
