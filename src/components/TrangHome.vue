<template>
  <div class="home-container">
    <nav>
      <!-- Menu -->
      <router-link to="/phankhoilon">Xe phân khối lớn</router-link> |
      <router-link to="/taycon">Xe tay côn</router-link> |
      <router-link to="/tayga">Xe tay ga</router-link> |
      <router-link to="/xeso">Xe số</router-link> |
      <router-link to="/payment">Thanh toán</router-link> |
      <router-link to="/cart">Giỏ hàng</router-link>

      <!-- Thanh tìm kiếm -->
      <div class="search-bar">
        <input
          type="text"
          v-model="searchQuery"
          placeholder="Tìm kiếm xe..."
          @input="fetchSearchResults"
        />
        <div v-if="searchResults.length" class="search-results">
          <ul>
            <li
              v-for="item in searchResults"
              :key="item.id"
              @click="goToProduct(item)"
            >
            <img :src="getImageUrl(item.image)" alt="ảnh xe" class="search-thumb" />
              {{ item.name }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Nếu đã đăng nhập -->
      <template v-if="isLoggedIn">
        <button @click="logout" class="auth-button">Đăng xuất</button>
        <img :src="avatarUrl" alt="avatar" class="avatar" />
        <span class="user-email">{{ userEmail }}</span>
      </template>

      <!-- Nếu chưa đăng nhập -->
      <template v-else>
        <button @click="goLogin" class="auth-button">Đăng nhập</button>
      </template>
    </nav>

    <!-- Nội dung -->
    <Product />
    <router-view />

    <!-- Footer -->
    <footer class="footer">
      <p>© 2025 Cửa Hàng Xe Máy. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
import Product from './ProductCompo.vue'
import { useProductStore } from '@/stores/ProductStore'

export default {
  components: { Product },
  data() {
    return {
      isLoggedIn: false,
      avatarUrl: 'https://www.gravatar.com/avatar/?d=mp',
      userEmail: '',
      searchQuery: '',
      searchResults: []
    }
  },
  mounted() {
    this.loadUserData()
    window.addEventListener('storage', this.loadUserData)
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.loadUserData)
  },
  methods: {
    loadUserData() {
      this.isLoggedIn = localStorage.getItem('loggedIn') === 'true'
      this.avatarUrl =
        localStorage.getItem('userAvatar') || 'https://www.gravatar.com/avatar/?d=mp'
      this.userEmail = localStorage.getItem('userEmail') || ''
    },
    goLogin() {
      this.$router.push('/login')
    },
    logout() {
      localStorage.removeItem('loggedIn')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userAvatar')
      this.isLoggedIn = false
      this.avatarUrl = 'https://www.gravatar.com/avatar/?d=mp'
      this.userEmail = ''
      this.$router.push('/')
    },
    async fetchSearchResults() {
      if (!this.searchQuery.trim()) {
        this.searchResults = []
        return
      }
      const store = useProductStore()
      this.searchResults = await store.searchBikes(this.searchQuery)
    },
    goToProduct(item) {
      this.searchResults = []
      this.searchQuery = ''
      this.$router.push(`/${item.type}/${item.id}`)
    },
    getImageUrl(path) {
  return path ? `/${path}` : '/assets/default.jpg'
    }
  }
}
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 1rem 1rem;
}

nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

nav a {
  text-decoration: none;
  color: #333;
  font-weight: 600;
  font-size: 1.1rem;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition: background-color 0.3s, color 0.3s;
}

nav a:hover {
  color: #ffffff;
  background-color: #007bff;
}

.search-bar {
  position: relative;
}

.search-bar input {
  padding: 5px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.search-results {
  position: absolute;
  top: 35px;
  left: 0;
  background: white;
  border: 1px solid #ddd;
  width: 200px;
  z-index: 100;
  box-shadow: 0px 2px 5px rgba(0,0,0,0.1);
}

.search-results ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.search-results li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.search-results li:hover {
  background-color: #f0f0f0;
}

.search-thumb {
  width: 40px;
  height: 30px;
  object-fit: cover;
  border-radius: 4px;
}


.auth-button {
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.auth-button:hover {
  background-color: #0056b3;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-left: 10px;
  cursor: pointer;
}

.user-email {
  margin-left: 10px;
  font-weight: 600;
  color: #333;
  font-size: 1rem;
}

.footer {
  margin-top: 2rem;
  padding: 1rem;
  text-align: center;
  background-color: #f8f8f8;
  border-top: 1px solid #ddd;
  width: 100%;
}
</style>
