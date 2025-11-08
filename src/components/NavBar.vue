<template>
  <nav class="navbar">
    <!-- Menu -->
    <ul class="nav-links">
      <li><router-link to="/">Trang chủ</router-link></li>
      <span>|</span>
      <li><router-link to="/phankhoilon">Xe phân khối lớn</router-link></li>
      <span>|</span>
      <li><router-link to="/taycon">Xe tay côn</router-link></li>
      <span>|</span>
      <li><router-link to="/tayga">Xe tay ga</router-link></li>
      <span>|</span>
      <li><router-link to="/xeso">Xe số</router-link></li>
      <span>|</span>
      <li><router-link to="/payment">Thanh toán</router-link></li>
      <span>|</span>
      <li><router-link to="/cart">Giỏ hàng</router-link></li>
    </ul>

    <!-- Thanh tìm kiếm -->
    <div class="search-bar">
      <input
        type="text"
        v-model="searchQuery"
        placeholder="Tìm kiếm xe..."
        @input="fetchSearchResults"
      />
      <!-- Kết quả tìm kiếm -->
      <div v-if="searchResults.length" class="search-results">
        <ul>
          <li 
            v-for="item in searchResults" 
            :key="item.id" 
            class="search-item"
          >
            <router-link :to="`/${item.type}/${item.id}`" @click="clearSearch">
              <img :src="getImageUrl(item.image)" alt="ảnh xe" />
              <span>{{ item.name }}</span>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useProductStore } from "@/stores/ProductStore";

const store = useProductStore();
const searchQuery = ref("");
const searchResults = ref([]);

const fetchSearchResults = async () => {
  if (!searchQuery.value.trim()) {
    searchResults.value = [];
    return;
  }
  searchResults.value = await store.searchBikes(searchQuery.value);
};

const clearSearch = () => {
  searchQuery.value = "";
  searchResults.value = [];
};

const getImageUrl = (path) => path ? `/${path}` : "/assets/default.jpg";
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 15px;
  border-bottom: 1px solid #ddd;
  background-color: white;
  gap: 20px;
}

.nav-links {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  margin: 0;
}

.nav-links li {
  font-weight: bold;
}

.nav-links li a {
  text-decoration: none;
  color: #333;
}

.nav-links li a:hover {
  color: #ff6600;
}

.navbar span {
  color: #999;
}

/* Search bar */
.search-bar {
  position: relative;
}

.search-bar input {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 20px;
  min-width: 220px;
  transition: all 0.2s;
}

.search-bar input:focus {
  outline: none;
  border-color: #ff6600;
  box-shadow: 0 0 4px rgba(255,102,0,0.4);
}

/* Kết quả tìm kiếm */
.search-results {
  position: absolute;
  top: 38px;
  left: 0;
  background: white;
  border: 1px solid #ddd;
  width: 260px;
  z-index: 100;
  box-shadow: 0px 2px 8px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
}

.search-results ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.search-item {
  display: flex;
}

.search-item a {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  text-decoration: none;
  color: #333;
  width: 100%;
  transition: background-color 0.2s;
}

.search-item a:hover {
  background-color: #f8f8f8;
}

.search-item img {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 4px;
}
</style>
