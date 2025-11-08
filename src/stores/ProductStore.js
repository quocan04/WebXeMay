import { defineStore } from 'pinia'
import axios from 'axios'
import { APIURL } from '@/constraint'

export const useProductStore = defineStore('product', {
  state: () => ({
    selectedBike: null,
    bikes: [],
    comments: [],
    ratings: [],
    error: null
  }),
  actions: {
    setSelectedBike(bike) {
      this.selectedBike = bike
    },

    async fetchBikes() {
      try {
        const response = await axios.get(`${APIURL}`)
        this.bikes = response.data
        this.error = null
      } catch (error) {
        this.error = error
      }
    },
  
    async fetchBikeDetail(type, id) {
      try {
        const [bikeRes, commentRes] = await Promise.all([
          axios.get(`${APIURL}/${type}/${id}`),
          axios.get(`${APIURL}/comments?bikeId=${id}`)
        ])
        this.selectedBike = {
          ...bikeRes.data,
          comments: commentRes.data 
        }
        this.error = null
      } catch (error) {
        this.error = error
        this.selectedBike = null
      }
    },

    getAverageRating() {
      if (!this.selectedBike?.comments?.length) return 0
      const total = this.selectedBike.comments.reduce((sum, c) => sum + (c.rating || 0), 0)
      return total / this.selectedBike.comments.length
    },

    async addComment(bikeId, { userId, comment, rating, createdAt }) {
      await axios.post(`${APIURL}/comments`, {
        bikeId,
        userId,
        comment,
        rating,
        createdAt
      })
      await this.fetchBikeDetail(this.selectedBike.type, bikeId)
    },

    async searchBikes(query) {
      if (!query.trim()) return []

      try {
        const endpoints = [
          `${APIURL}/tayga`,
          `${APIURL}/taycon`,
          `${APIURL}/xeso`,
          `${APIURL}/phankhoilon`
        ]
        const responses = await Promise.all(endpoints.map(url => axios.get(url)))
        const allBikes = responses.flatMap(res => res.data)

        return allBikes.filter(bike =>
          bike.name.toLowerCase().includes(query.toLowerCase())
        )
      } catch (error) {
        console.error("Lỗi khi tìm kiếm:", error)
        return []
      }
    }
  }
})
