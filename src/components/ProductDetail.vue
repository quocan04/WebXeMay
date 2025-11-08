<template>
  <div class="page-container">
    <!-- Header -->
    <header class="top-header">
      <h1>HONDA</h1>
    </header>

    <!-- Nội dung sản phẩm -->
    <div class="product-detail-wrapper" v-if="store.selectedBike">
      <header class="custom-header">
        <div class="header-content">
          <router-link to="/" class="back-link">← Về trang chủ</router-link>
          <span class="brand-name">HONDA</span>
          <span class="product-title">{{ store.selectedBike?.name || 'Chi tiết xe' }}</span>
        </div>
      </header>

      <div class="product-card">
        <img
          :src="getImageUrl(store.selectedBike.image)"
          :alt="store.selectedBike.name"
          class="product-image"
          @error="onImageError"
        />

        <div class="product-info">
          <h1 class="bike-name">{{ store.selectedBike.name }}</h1>
          <p><strong>Loại xe:</strong> {{ store.selectedBike.type || 'Không rõ' }}</p>
          <p><strong>Giá bán:</strong> {{ formatPrice(store.selectedBike.price) }}</p>

          <button class="add-to-cart-btn" @click="addToCart(store.selectedBike)">
            🛒 Thêm vào giỏ hàng
          </button>
        </div>
      </div>

      <!-- Mô tả sản phẩm -->
      <div class="product-description">
        <h2>Mô tả sản phẩm</h2>
        <p>{{ store.selectedBike.description || 'Đang cập nhật' }}</p>
      </div>

      <!-- START: Phần bình luận -->
      <div class="ratings-comments-section">
        <div class="section-header">
          <h2>Đánh giá sản phẩm</h2>
          <div class="average-rating">
            <span class="rating-stars">
              <span v-for="i in 5" :key="i" :class="['star', { filled: i <= averageRating }]">★</span>
            </span>
            <span class="rating-value">{{ averageRating.toFixed(1) }}/5</span>
          </div>
        </div>

        <div class="comments-container">
          <div v-if="store.selectedBike.comments?.length" class="comments-list">
            <div v-for="(comment, index) in store.selectedBike.comments" :key="index" class="comment-card">
              <div class="user-info">
                <img src="https://placehold.co/40x40" alt="Người dùng ảnh đại diện" class="user-avatar" />
                <span class="user-name">{{ comment.user || 'Khách' }}</span>
              </div>
              <div class="comment-content">
                <div class="comment-rating">
                  <span v-for="i in 5" :key="i" :class="['star', { filled: i <= comment.rating }]">★</span>
                </div>
                <p class="comment-text">{{ comment.comment }}</p>
                <span class="comment-date">Đăng ngày {{ formatDate(comment.createdAt) }}</span>
              </div>
            </div>
          </div>

          <div v-else class="no-comments">
            <p>Chưa có đánh giá nào cho sản phẩm này</p>
          </div>

          <div class="add-comment-card">
            <h3>Viết đánh giá của bạn</h3>
            <div class="rating-input">
              <span>Đánh giá:</span>
              <div class="star-rating">
                <span v-for="i in 5" 
                      :key="i" 
                      :class="['star', { filled: i <= newComment.rating }]" 
                      @click="newComment.rating = i">★</span>
              </div>
            </div>
            <textarea v-model="newComment.text" 
                      placeholder="Chia sẻ cảm nhận của bạn về sản phẩm..." 
                      class="comment-input"></textarea>
            <button @click="submitComment" class="submit-comment-btn">Gửi đánh giá</button>
          </div>
        </div>
      </div>
      <!-- END: Phần bình luận -->
    </div>

    <div v-else-if="store.error" class="error-message">
      {{ store.error }}
    </div>

    <div v-else class="loading-message">
      Đang tải thông tin sản phẩm...
    </div>

    <!-- Footer -->
    <footer class="custom-footer">
      <div class="footer-content">
        <p><strong>Địa chỉ:</strong> 371 Nguyễn Kiệm, Phường Gò Vấp, Thành phố Hồ Chí Minh</p>
        <iframe
          src="https://www.google.com/maps?q=371+Nguyễn+Kiệm&output=embed"
          width="100%"
          height="200"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
        ></iframe>
        <p class="connect-text">Liên hệ với chúng tôi ngay qua số điện thoại: 0364424536</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/ProductStore'

const store = useProductStore()
const route = useRoute()

const getImageUrl = (path) => path ? `/${path}` : '/assets/default.jpg'
const onImageError = (event) => {
  event.target.src = '/assets/default.jpg'
}
const addToCart = (bike) => {
  if (!bike || !bike.id) {
    alert("❌ Không thể thêm sản phẩm này!");
    return;
  }

  // Lấy giỏ hàng hiện tại từ localStorage (nếu chưa có thì là mảng rỗng)
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Tìm xem sản phẩm đã tồn tại trong giỏ hàng chưa
  const existingItem = cart.find(item => item.id === bike.id);

  if (existingItem) {
    // Nếu đã tồn tại → tăng số lượng
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    // Nếu chưa có → thêm mới
    cart.push({
      id: bike.id,
      name: bike.name,
      price: bike.price,
      image: bike.image,
      quantity: 1
    });
  }

  // Lưu lại vào localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Thông báo thành công
  alert(`✅ Đã thêm "${bike.name}" vào giỏ hàng!`);
};
const formatPrice = (price) => {
  if (!price) return 'Chưa cập nhật'
  return price.toLocaleString('vi-VN') + ' VNĐ'
}

const formatDate = (dateString) => {
  if (!dateString) return '--/--/----'
  const date = new Date(dateString)
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
}

const averageRating = computed(() => store.getAverageRating())

const newComment = ref({ 
  text: '', 
  rating: 0,  
  user: 'Khách',
  date: new Date().toISOString()
})

const submitComment = async () => {
  if (newComment.value.text && newComment.value.rating > 0) {
    await store.addComment(store.selectedBike.id, {
      userId: '04ac',
      comment: newComment.value.text,
      rating: newComment.value.rating,
      createdAt: newComment.value.date
    })
    newComment.value = { text: '', rating: 0, user: 'Khách', date: new Date().toISOString() }
  }
}

onMounted(async () => {
  const type = route.params.type
  const id = route.params.id
  await store.fetchBikeDetail(type, id)
})
</script>

<style scoped>
.page-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.top-header {
  background-color: #c60000;
  color: white;
  text-align: center;
  padding: 15px 0;
  font-size: 24px;
  font-weight: bold;
}

.product-detail-wrapper {
  max-width: 960px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: 'Segoe UI', sans-serif;
}

.custom-header {
  background-color: #c60000;
  padding: 12px 24px;
  color: white;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
}

.back-link {
  color: white;
  text-decoration: none;
  font-size: 0.9rem;
  padding: 6px 10px;
  border: 1px solid white;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.back-link:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.brand-name {
  font-weight: 700;
  font-size: 1.3rem;
  letter-spacing: 1px;
}

.product-title {
  font-size: 1rem;
  opacity: 0.9;
}

/* === Giao diện mới giống ảnh === */
.product-card {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  padding: 20px;
  gap: 30px;
}

.product-image {
  width: 280px;
  object-fit: contain;
  border-radius: 8px;
  background-color: #fff;
}

.product-info {
  flex: 1;
}

.bike-name {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.product-info p {
  margin: 6px 0;
}

.add-to-cart-btn {
  background-color: #c60000;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background-color 0.3s;
}

.add-to-cart-btn:hover {
  background-color: #a50000;
}

/* Mô tả sản phẩm */
.product-description {
  margin-top: 30px;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.product-description h2 {
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.product-description p {
  color: #333;
  line-height: 1.6;
}

.error-message,
.loading-message {
  text-align: center;
  margin-top: 60px;
  font-size: 1.1rem;
}

.error-message {
  color: red;
  font-weight: bold;
}

.loading-message {
  color: #555;
}

/* Bình luận giữ nguyên */
.ratings-comments-section {
  margin-top: 50px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
  padding: 25px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f0f0f0;
}

.average-rating {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rating-stars, .comment-rating, .star-rating {
  display: inline-flex;
}

.star {
  color: #ddd;
  font-size: 22px;
  cursor: pointer;
  transition: color 0.2s;
}

.star.filled {
  color: #ffc107;
}

.rating-value {
  font-weight: bold;
  font-size: 18px;
  color: #333;
}

.comments-container {
  margin-top: 20px;
}

.comment-card {
  display: flex;
  gap: 15px;
  padding: 20px 0;
  border-bottom: 1px solid #f5f5f5;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 5px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #555;
}

.comment-content {
  flex: 1;
}

.comment-rating {
  margin-bottom: 8px;
}

.comment-text {
  margin: 8px 0;
  line-height: 1.5;
  color: #333;
}

.comment-date {
  font-size: 12px;
  color: #888;
}

.no-comments {
  text-align: center;
  padding: 30px;
  color: #888;
}

.add-comment-card {
  margin-top: 30px;
  padding: 25px;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #eee;
}

.rating-input {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 15px 0;
}

.comment-input {
  width: 100%;
  height: 100px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  resize: none;
  font-family: inherit;
  margin-bottom: 15px;
  transition: border-color 0.3s;
}

.comment-input:focus {
  outline: none;
  border-color: #c60000;
}

.submit-comment-btn {
  background-color: #c60000;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-comment-btn:hover {
  background-color: #a50000;
}

/* Footer */
.custom-footer {
  background-color: #c60000;
  color: white;
  padding: 15px;
  text-align: center;
  margin-top: auto;
}

.custom-footer p {
  margin: 5px 0;
}

.connect-text {
  margin-top: 10px;
  font-weight: bold;
}

.footer-content iframe {
  margin-top: 10px;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .product-card {
    flex-direction: column;
    align-items: center;
  }

  .comment-card {
    flex-direction: column;
  }
  
  .user-info {
    flex-direction: row;
    gap: 10px;
    margin-bottom: 10px;
  }
}
</style>
