<template>
  <div>
    <CartCompo />
  </div>
</template>

<script>
import CartCompo from '@/components/CartCompo.vue'

export default {
  name: 'CartPage', // Tên nhiều từ -> không lỗi lint
  components: { CartCompo }
}
</script>
