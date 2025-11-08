<template>
  <div class="payment-container">
    <h2>Thanh toán</h2>

    <p><strong>Email người mua:</strong> {{ userEmail }}</p>

    <div v-if="cartItems.length === 0">
      <p>Giỏ hàng trống.</p>
    </div>

    <div v-else>
      <div class="cart-item" v-for="item in cartItems" :key="item.id">
        <img :src="getImageUrl(item.image)" alt="Ảnh sản phẩm" class="cart-image" />
        <div>
          <p>{{ item.name }}</p>
          <p>Giá: {{ formatPrice(item.price) }} VNĐ</p>
          <p>Số lượng: {{ item.quantity }}</p>
        </div>
      </div>

      <h3>Tổng tiền: {{ formatPrice(totalPrice) }} VNĐ</h3>

      <h3>Quét mã QR để thanh toán:</h3>
      <img :src="qrImageUrl" alt="QR Code thanh toán VietQR" width="250" />
      
      <p><strong>Chủ tài khoản:</strong> TRAN QUOC AN</p>
      <p><strong>Ngân hàng:</strong> Sacombank (STB)</p>
      <p><strong>Số tài khoản:</strong> 070133379612</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useCartStore } from '@/stores/CartStore'

// Lấy email từ localStorage
const userEmail = localStorage.getItem('userEmail') || 'Chưa đăng nhập'

// Lấy store giỏ hàng
const cartStore = useCartStore()

// Load giỏ hàng từ localStorage khi trang được mount
onMounted(() => {
  cartStore.loadFromLocalStorage()
})

// Computed giỏ hàng
const cartItems = computed(() => cartStore.items)

// Tính tổng tiền
const totalPrice = computed(() =>
  cartStore.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

// Format tiền
const formatPrice = (value) => value.toLocaleString('vi-VN')

// Xử lý ảnh sản phẩm
const getImageUrl = (path) => (path ? `/${path}` : '/assets/default.jpg')

// Thông tin chuyển khoản
const bankCode = 'STB' // Sacombank
const accountNumber = '070133379612'
const accountName = 'TRAN QUOC AN'

// Tạo URL ảnh QR VietQR động
const qrImageUrl = computed(() => {
  const baseUrl = 'https://img.vietqr.io/image'
  const amount = totalPrice.value
  const qrUrl = `${baseUrl}/${bankCode}-${accountNumber}-compact2.png?amount=${amount}&addInfo=Thanh%20toan%20don%20hang&accountName=${encodeURIComponent(accountName)}`
  return qrUrl
})
</script>
