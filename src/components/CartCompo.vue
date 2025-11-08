<template>
  <div class="cart-container">
    <h1>🛒 Giỏ hàng của bạn</h1>

    <!-- Nếu giỏ hàng trống -->
    <div v-if="cart.length === 0">
      <p>Giỏ hàng trống</p>
    </div>

    <!-- Nếu có sản phẩm -->
    <div v-else>
      <div class="cart-item" v-for="item in cart" :key="item.id">
        <img :src="item.image" alt="ảnh xe" class="cart-image" />
        <div class="cart-info">
          <h3>{{ item.name }}</h3>
          <p>Giá: {{ formatPrice(item.price) }} VNĐ</p>

          <!-- Số lượng -->
          <div class="quantity-control">
            <button @click="decreaseQuantity(item)">-</button>
            <input
              type="number"
              v-model.number="item.quantity"
              @change="updateQuantity(item)"
              min="1"
            />
            <button @click="increaseQuantity(item)">+</button>
          </div>

          <button @click="removeFromCart(item.id)">❌ Xóa</button>
        </div>
      </div>

      <div class="cart-total">
        <h2>Tổng tiền: {{ formatPrice(totalPrice) }} VNĐ</h2>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      cart: JSON.parse(localStorage.getItem("cart")) || []
    };
  },
  computed: {
    totalPrice() {
      return this.cart.reduce(
        (sum, item) => sum + item.price * (item.quantity || 1),
        0
      );
    }
  },
  methods: {
    formatPrice(value) {
      return value.toLocaleString("vi-VN");
    },
    removeFromCart(id) {
      this.cart = this.cart.filter(item => item.id !== id);
      this.saveCart();
    },
    saveCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },
    increaseQuantity(item) {
      item.quantity = (item.quantity || 1) + 1;
      this.saveCart();
    },
    decreaseQuantity(item) {
      if ((item.quantity || 1) > 1) {
        item.quantity = item.quantity - 1;
        this.saveCart();
      }
    },
    updateQuantity(item) {
      // Đảm bảo số lượng không nhỏ hơn 1
      if (!item.quantity || item.quantity < 1) {
        item.quantity = 1;
      }
      this.saveCart();
    }
  }
};
</script>

<style scoped>
.cart-container {
  max-width: 800px;
  margin: auto;
  padding: 20px;
}
.cart-item {
  display: flex;
  gap: 20px;
  padding: 10px;
  border-bottom: 1px solid #ddd;
}
.cart-image {
  width: 120px;
  height: auto;
}
.cart-info {
  flex: 1;
}
.cart-total {
  margin-top: 20px;
  font-size: 1.5rem;
  font-weight: bold;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 10px 0;
}

.quantity-control button {
  width: 30px;
  height: 30px;
  font-size: 18px;
  cursor: pointer;
}

.quantity-control input {
  width: 50px;
  text-align: center;
  font-size: 16px;
  padding: 3px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
</style>
