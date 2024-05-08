<template>
  <div class="review-page">
    <h1>Write a Review</h1>
    <MenuItem
      :name="itemData?.name"
      :description="itemData?.description"
    ></MenuItem>
    <form @submit.prevent="submitReview">
      <div class="form-group">
        <label for="reviewText">Review</label>
        <textarea
          id="reviewText"
          v-model="reviewText"
          rows="5"
          cols="50"
        ></textarea>
      </div>
      <div class="form-group">
        <label for="starRating">Rating:</label>
        <star-rating
          v-model:rating="starRating"
          :star-size="24"
          :read-only="false"
          :show-rating="false"
        ></star-rating>
      </div>
      <button type="submit">Submit Review</button>
    </form>
  </div>
</template>

<script lang="ts">
import axios from "axios";
import { onMounted, ref } from "vue";
import { MenuItemReviewShared } from "../../../shared/types";
import MenuItem from "../components/MenuItem.vue";

import StarRating from "vue-star-rating";

export default {
  name: "ReviewPage",
  // components: {
  //   StarRating
  // },
  setup(props) {
    const itemData = ref<MenuItemReviewShared | null>(null);
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_SERVICE_URL}/review/${props.id}`,
        );
        itemData.value = response.data;
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    onMounted(() => {
      fetchData();
    });
    return { itemData };
  },
  data() {
    return {
      reviewText: "",
      starRating: 0,
    };
  },
  props: {
    id: String,
  },
  methods: {
    async submitReview() {
      await axios.post(
        `${import.meta.env.VITE_SERVICE_URL}/review/${this.id}`,
        {
          reviewText: this.reviewText,
          starRating: this.starRating,
        },
      );

      // Reset form after submission if needed
      this.reviewText = "";
      this.starRating = 0;
    },
    async getReview() {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVICE_URL}/menus?name=${this.id}`,
      );
      console.log(response);
    },
  },
  components: { MenuItem, StarRating },
};
</script>

<style scoped>
.review-page {
  max-width: 600px;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 20px;
}

textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  padding: 10px 20px;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>
