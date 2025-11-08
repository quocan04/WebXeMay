<template>
  <div>
    <NavBar />
    <!-- Header (Logo + Tiêu đề) chỉ ở trang chủ -->
    <div v-if="isHomePage" class="header">
      <img src="@/assets/img/Logo.jpg" alt="Logo" class="logo" />
      <h1 class="title">Cửa hàng Xe Máy</h1>

      <!-- <router-link to="/login">
        <button class="login-button">Đăng nhập</button>
      </router-link> -->
    </div>

    <!-- Nội dung chính -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import NavBar from "./components/NavBar.vue";

const route = useRoute()
const isHomePage = computed(() => route.path === '/')
</script>

<style scoped>
.header {
  background-color: #1a1a1a;
  color: white;
  text-align: center;
  padding: 20px 0 40px;
}

.logo {
  max-width: 200px;
  width: 100%;
  display: block;
  margin: 0 auto;
}

.title {
  margin-top: 10px;
  font-size: 28px;
  font-weight: bold;
}

.login-button {
  background-color: #0ef;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 6px;
  color: #1f293a;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
}

.main-content {
  padding: 30px;
  background-color: #f8f8f8;
  min-height: calc(100vh - 100px);
}
</style>