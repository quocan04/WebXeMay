<template>
  <div>
    <!-- Avatar để click hiển thị modal -->
    <img
      src="https://www.gravatar.com/avatar/?d=mp"
      alt="avatar"
      class="avatar"
      @click="showModal = true"
    />

    <!-- Modal chỉnh sửa thông tin -->
    <!-- <div v-if="showModal" class="modal">
      <div class="modal-content">
        <h3>Chỉnh sửa thông tin</h3>
        <label>Email:</label>
        <input v-model="user.email" type="email" />
        <label>Mật khẩu:</label>
        <input v-model="user.password" type="password"/>
        <div class="actions">
          <button @click="saveUser">Lưu</button>
          <button @click="showModal = false">Hủy</button>
        </div>
      </div> -->
    <!-- </div> -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      showModal: false,
      userId: '',
      user: {
        email: '',
        password: ''
      }
    };
  },
  async mounted() {
    // Lấy ID người dùng từ localStorage
    const id = localStorage.getItem("userId");
    if (!id) {
      alert("Chưa đăng nhập.");
      return;
    }
    this.userId = id;

    // Gọi API để lấy thông tin user
    try {
      const res = await fetch(`http://localhost:3000/user/${this.userId}`);
      if (!res.ok) throw new Error("Không tìm thấy người dùng");
      const data = await res.json();
      this.user = data;
    } catch (error) {
      alert("Lỗi khi lấy thông tin người dùng");
      console.error(error);
    }
  },
  methods: {
    async saveUser() {
      try {
        await fetch(`http://localhost:3000/user/${this.userId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(this.user)
        });
        alert("Lưu thành công!");
        this.showModal = false;
      } catch (err) {
        alert("Lưu thất bại");
        console.error(err);
      }
    }
  }
};
</script>

<style scoped>
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
}
.modal {
  position: fixed;
  top: 25%;
  left: 50%;
  transform: translate(-50%, -25%);
  background: white;
  padding: 20px;
  border: 1px solid #ccc;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}
.modal-content {
  display: flex;
  flex-direction: column;
}
.modal-content input {
  margin-bottom: 10px;
  padding: 8px;
}
.actions {
  display: flex;
  justify-content: space-between;
}
.actions button {
  padding: 6px 12px;
  cursor: pointer;
}
</style>
