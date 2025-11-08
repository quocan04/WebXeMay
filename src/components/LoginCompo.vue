<template>
  <div class="login-page">
    <div class="login-card">
      <form v-if="step === 3" @submit.prevent="handleRegister">
        <div class="login-title">
          <h2>Đăng ký</h2>
          <p>Hãy tạo tài khoản để sử dụng dịch vụ</p>
        </div>
        <div class="input-box">
          <input type="text" v-model="registerEmail" required />
          <label>Nhập Email</label>
        </div>
        <div class="input-box">
          <input type="password" v-model="registerPassword" required />
          <label>Nhập mật khẩu</label>
        </div>
        <div class="btn-box">
          <button type="button" @click="goBackToLogin">Quay lại</button>
          <button type="submit">Đăng ký</button>
        </div>
      </form>

      <form v-else @submit.prevent="handleSubmit">
        <div class="login-title">
          <h2>{{ title }}</h2>
          <p>{{ subtitle }}</p>
        </div>

        <!-- Form nhập Email -->
        <transition name="slide-fade" mode="out-in">
          <div v-if="step === 1" key="email-step">
            <div class="input-box">
              <input type="text" v-model="email" required autofocus />
              <label>Nhập Email</label>
            </div>
            <div class="forgot">
              <a href="#">Quên Email?</a>
            </div>
            <div class="btn-box">
              <a href="#" @click="goToRegister">Tạo tài khoản</a>
              <button type="button" @click="nextStep">Tiếp tục</button>
            </div>
          </div>

          <!-- Form nhập Password -->
          <div v-else key="password-step">
            <div class="input-box">
              <input :type="showPassword ? 'text' : 'password'" v-model="password" required />
              <label>Nhập mật khẩu</label>
            </div>
            <div class="forgot show">
              <a href="#">Quên Password?</a>
              <label>
                <input type="checkbox" v-model="showPassword" />
                Hiển thị
              </label>
            </div>
            <div class="btn-box">
              <button type="button" @click="goBack">Quay lại</button>
              <button type="submit">Đăng nhập</button>
            </div>
          </div>
        </transition>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const step = ref(1)
const email = ref('')
const password = ref('')
const showPassword = ref(false)

const title = ref('Đăng nhập')
const subtitle = ref('Hãy đăng nhập để sử dụng toàn bộ dịch vụ')

const registerEmail = ref('')
const registerPassword = ref('')

const validateEmail = (emailStr) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailPattern.test(emailStr)
}

const validatePassword = (passStr) => {
  return passStr.length >= 6
}

const nextStep = () => {
  if (!validateEmail(email.value)) {
    alert('❌ Email không hợp lệ! Vui lòng nhập đúng định dạng.')
    return
  }
  step.value = 2
  title.value = 'Xin chào'
  subtitle.value = email.value
}

const goBack = () => {
  step.value = 1
  title.value = 'Đăng nhập'
  subtitle.value = 'Hãy đăng nhập để sử dụng toàn bộ dịch vụ'
}

const goBackToLogin = () => {
  step.value = 1
}

const goToRegister = () => {
  step.value = 3
}

const handleSubmit = async () => {
  if (!validatePassword(password.value)) {
    alert('❌ Mật khẩu phải có ít nhất 6 ký tự!')
    return
  }

  try {
    const response = await axios.get('http://localhost:3000/user');
    const users = response.data;

    const user = users.find(user => user.email === email.value && user.password === password.value);
    if (user) {
      alert(`✅ Đăng nhập thành công:\nEmail: ${email.value}`);
      localStorage.setItem('loggedIn', true); 
      localStorage.setItem('userEmail', email.value); 
      step.value = 1;
      title.value = 'Đăng nhập';
      subtitle.value = 'Hãy đăng nhập để sử dụng toàn bộ dịch vụ';
      window.location.href = '/';
    } else {
      alert('❌ Email hoặc mật khẩu không đúng!');
    }
  } catch (error) {
    console.error('Lỗi khi đăng nhập:', error);
  }
};

const handleRegister = async () => {
  if (!validateEmail(registerEmail.value)) {
    alert('❌ Email không hợp lệ! Vui lòng nhập đúng định dạng.')
    return
  }
  if (!validatePassword(registerPassword.value)) {
    alert('❌ Mật khẩu phải có ít nhất 6 ký tự!')
    return
  }

  try {
    const response = await axios.get('http://localhost:3000/user');
    const users = response.data;

    const userExists = users.some(user => user.email === registerEmail.value);
    if (userExists) {
      alert('❌ Email đã tồn tại!');
      return;
    }

    const newUser = {
      email: registerEmail.value,
      password: registerPassword.value
    };

    await axios.post('http://localhost:3000/user', newUser);
    alert('✅ Đăng ký thành công!');
    step.value = 1;
  } catch (error) {
    console.error('Lỗi khi đăng ký:', error);
  }
};
</script>


<style scoped>
.login-page {
  background-color: #1f293a;
  min-height: 100vh;
  padding: 60px 20px;
  display: flex;
  justify-content: center;
}

.login-card {
  background-color: #222e42;
  border: 2px solid #0ef;
  border-radius: 16px;
  padding: 40px 30px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 0 20px rgba(0, 238, 255, 0.2);
}

.login-title {
  text-align: center;
  color: #fff;
  margin-bottom: 30px;
}

.login-title h2 {
  font-size: 28px;
  margin-bottom: 8px;
}

.login-title p {
  font-size: 15px;
  color: #ccc;
}

.input-box {
  position: relative;
  margin-bottom: 20px;
}

.input-box input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #2c4766;
  border-radius: 8px;
  background: transparent;
  color: #fff;
  font-size: 16px;
  outline: none;
  transition: 0.3s ease;
  box-sizing: border-box;
}

.input-box input:focus,
.input-box input:valid {
  border-color: #0ef;
}

.input-box label {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #aaa;
  font-size: 16px;
  transition: 0.2s ease;
  pointer-events: none;
}

.input-box input:focus ~ label,
.input-box input:valid ~ label {
  top: -8px;
  left: 12px;
  font-size: 13px;
  background: #222e42;
  padding: 0 4px;
  color: #0ef;
}

.forgot {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  color: #aaa;
  font-size: 14px;
}

.forgot a {
  color: #0ef;
  text-decoration: none;
}

.forgot a:hover {
  text-decoration: underline;
}

.forgot.show {
  align-items: center;
}

.forgot.show label {
  display: flex;
  align-items: center;
  gap: 6px;
}

.btn-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-box a {
  color: #0ef;
  text-decoration: none;
  font-size: 14.5px;
}

.btn-box button {
  background-color: #0ef;
  color: #1f293a;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s ease;
}

.btn-box button:hover {
  opacity: 0.9;
}

.btn-box .btn-back {
  background: transparent;
  border: 2px solid #0ef;
  color: #0ef;
}


.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>