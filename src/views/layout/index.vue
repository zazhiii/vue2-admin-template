<script>
import SideBar from "@/views/layout/components/SideBar.vue";

export default {
  name: "LayoutView",
  components: {
    SideBar,
    HeaderBar: () => import('./components/HeaderBar.vue')
  }
}
</script>

<template>
  <div class="layout">
    <side-bar class="side-bar"/>
    <div class="content">
      <div class="header-bar">
        <header-bar/>
      </div>
      <router-view></router-view>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import "~@/styles/variables.scss";

.side-bar {
  width: 200px;
  min-height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  background-color: tomato;
}

.header-bar {
  height: 50px;
  position: fixed;
  top: 0;
  right: 0;
  left: $sideBarWidth;
}
</style>
