<template>
  <div> <div class="slider-container">
      <div class="slider" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <div class="slide" v-for="(image, index) in images" :key="index">
          <img :src="image" alt="banner"/>
        </div>
      </div>
      <button class="nav prev" @click="prevSlide">&#10094;</button>
      <button class="nav next" @click="nextSlide">&#10095;</button>
    </div>

    <div class="bike-categories">
      <div class="bike-item" @click="$router.push('/phankhoilon')">
        <img :src="require('@/assets/img/phankhoilon.jpg')" alt="Xe Phân khối lớn" class="bike-image" />
        <div class="bike-title">Xe Phân khối lớn</div>
        <div class="arrow">→</div>
      </div>
      <div class="bike-item" @click="$router.push('/taycon')">
        <img :src="require('@/assets/img/xecon.png')" alt="Xe Côn" class="bike-image" />
        <div class="bike-title">Xe Côn</div>
        <div class="arrow">→</div>
      </div>
      <div class="bike-item" @click="$router.push('/tayga')">
        <img :src="require('@/assets/img/tayga.jpg')" alt="Xe Tay ga" class="bike-image" />
        <div class="bike-title">Xe Tay ga</div>
        <div class="arrow">→</div>
      </div>
      <div class="bike-item" @click="$router.push('/xeso')">
        <img :src="require('@/assets/img/xeso.jpg')" alt="Xe Số" class="bike-image" />
        <div class="bike-title">Xe Số</div>
        <div class="arrow">→</div>
      </div>
    </div>
    
  </div> </template>

<script>
import { ref } from 'vue'

export default {
  name: 'ProductCompo',
  setup() {
    const currentIndex = ref(0)

    const images = [
      new URL('@/assets/img/Banner.jpg', import.meta.url).href,
      new URL('@/assets/img/Banner2.png', import.meta.url).href,
      new URL('@/assets/img/Banner3.jpg', import.meta.url).href,
      new URL('@/assets/img/Banner4.jpg', import.meta.url).href,
      new URL('@/assets/img/Banner5.jpg', import.meta.url).href
    ]

    const nextSlide = () => {
      currentIndex.value = (currentIndex.value + 1) % images.length
    }

    const prevSlide = () => {
      currentIndex.value = (currentIndex.value - 1 + images.length) % images.length
    }

    return {
      currentIndex,
      images,
      nextSlide,
      prevSlide
    }
  }
}
</script>

<style scoped>
.slider-container {
  position: relative;
  width: 100%;
  max-width: 100vw;
  overflow: hidden;
  margin: 0 auto;
  border-radius: 12px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.3);
}

.slider {
  display: flex;
  transition: transform 0.5s ease-in-out;
  width: 100%;
}

.slide {
  flex: 0 0 100%; 
}

.slide img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}
.nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 2rem;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  z-index: 10;
  border-radius: 50%;
  transition: background-color 0.3s ease;
}

.prev {
  left: 30px;
}

.next {
  right: 30px;
}

.nav:hover {
  background-color: rgba(0, 0, 0, 0.8);
}
.bike-categories {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
  margin: 20px 0;
}

.bike-item {
  text-align: center;
  cursor: pointer;
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 10px;
  width: 22%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.bike-item:hover {
  transform: scale(1.05);
}

.bike-image {
  max-width: 100%;
  height: auto;
  border-radius: 5px;
}

.bike-title {
  font-size: 1.2rem;
  margin-top: 10px;
  color: #333; /* Darker color for better contrast */
}
</style>