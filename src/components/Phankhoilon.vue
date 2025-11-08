<template>
    <img src="../assets/img/Banner2.png" alt="Banner" class="banner-image" />
  <div class="header-row">
  <router-link to="/" class="back-home-btn">← Về trang chủ</router-link>

  <h1>Xe phân khối lớn</h1>


    <!-- Lưới hiển thị xe -->
    <div class="motorbike-grid">
      <div
        v-for="(bike, index) in paginatedBikes"
        :key="index"
        class="bike-item"
        @click="goToProductDetail(bike)"
        style="text-decoration: none;"
      >
        <img
          :src="getImageUrl(bike.image)"
          :alt="bike.name"
          class="bike-image"
          @error="onImageError"
        />
        <div class="bike-title">{{ bike.name }}</div>
        <div class="bike-price">
          Giá: {{ bike.price ? bike.price.toLocaleString('vi-VN') : 'N/A' }} VNĐ
        </div>
        <div class="arrow">→</div>
      </div>
    </div>

    <!-- Phân trang -->
    <div v-if="totalPages > 1" class="pagination">
      <button @click="goToPage(currentPage - 1)" :disabled="currentPage === 1">←</button>

      <button
        v-for="page in totalPages"
        :key="page"
        @click="goToPage(page)"
        :class="{ active: currentPage === page }"
      >
        {{ page }}
      </button>

      <button @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages">→</button>
    </div>

    <!-- Lỗi -->
    <div v-if="error" style="color: red;">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { APIURL } from '@/constraint'
import { useProductStore } from '../stores/ProductStore'

// Store & router
const router = useRouter()
const productStore = useProductStore()

// State
const bikes = ref([])
const error = ref(null)
const loading = ref(false)

// Pagination
const currentPage = ref(1)
const itemsPerPage = 4

const totalPages = computed(() => {
  return Math.ceil(bikes.value.length / itemsPerPage)
})

const paginatedBikes = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return bikes.value.slice(start, start + itemsPerPage)
})

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Load dữ liệu từ API
const loadData = async () => {
  loading.value = true
  error.value = null
  const url = APIURL.endsWith('/') ? `${APIURL}phankhoilon` : `${APIURL}/phankhoilon`
  try {
    const response = await axios.get(url)
    bikes.value = response.data
    productStore.phankhoilon = response.data
  } catch (err) {
    error.value = `Lỗi: ${err.message} (URL: ${url})`
    console.error(err)
  } finally {
    loading.value = false
  }
}

// Xử lý ảnh lỗi
const getImageUrl = (path) => path ? `/${path}` : '/assets/default.jpg'
const onImageError = (event) => {
  event.target.src = '/assets/default.jpg'
}

// Khi click vào xe → sang trang chi tiết
const goToProductDetail = (bike) => {
  router.push({ name: 'ProductDetail', params: { type: 'phankhoilon', id: bike.id } })
}

onMounted(loadData)
</script>

<script>
export default {
  name: 'PhanKhoiLon'
}
</script>

<style scoped>
.phankhoilon-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
  color: #2c3e50;
}

.motorbike-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.bike-item {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  text-align: center;
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.bike-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.bike-image {
  width: 100%;
  height: 160px;
  object-fit: contain;
  margin-bottom: 10px;
  border-radius: 8px;
  background-color: #f0f0f0;
}

.bike-title {
  font-weight: bold;
  font-size: 1rem;
  margin-bottom: 8px;
  color: #333;
  min-height: 2.5em;
  line-height: 1.2em;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bike-price {
  font-size: 0.95rem;
  font-weight: bold;
  color: #e74c3c;
  margin-bottom: 5px;
}

.arrow {
  font-size: 1.5rem;
  color: #999;
}

/* Phân trang */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.pagination button {
  padding: 6px 12px;
  border: 1px solid #ccc;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.2s;
}

.pagination button:hover {
  background-color: #eee;
}

.pagination button.active {
  background-color: #c60000;
  color: white;
  border-color: #c60000;
  font-weight: bold;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.back-home-btn {
  display: inline-block;
  position: absolute; /* Đẩy về góc */
  top: 20px;
  left: 20px;
  z-index: 10;

  padding: 8px 16px;
  background-color: #c60000;
  color: white;
  border-radius: 6px;
  font-weight: bold;
  text-decoration: none;
  font-size: 0.95rem;
  transition: background-color 0.3s, transform 0.2s;
  box-shadow: 0 4px 12px rgba(198, 0, 0, 0.3);
}

.back-home-btn:hover {
  background-color: #a00000;
  transform: translateY(-1px);
}

.back-home-btn:active {
  background-color: #880000;
  transform: scale(0.97);
}

</style>
