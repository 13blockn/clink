<template>
  <div class="review-page">
    <div class="review-item-container">
      <span class="review-title">Write a Review</span>
      <MenuItem
        :name="itemData?.name"
        :description="itemData?.description"
        :starRating="itemData?.averageRating"
        :numReviews="itemData?.numberOfReviews"
      ></MenuItem>
    </div>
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
import { onMounted, ref } from "vue";
import { MenuItemReviewShared } from "../../../shared/types";
import MenuItem from "../components/MenuItem.vue";
import { useAxios } from "../axiosPlugin";

import StarRating from "vue-star-rating";
import { AxiosResponse } from "axios";
import { useToast } from "@/components/ui/toast";

export default {
  name: "ReviewPage",
  // components: {
  //   StarRating
  // },
  setup(props) {
    const itemData = ref<MenuItemReviewShared | null>(null);
    const client = useAxios();
    const { toast } = useToast();
    const fetchData = async () => {
      try {
        const response = await client.get(`/review/${props.id}`);
        itemData.value = response.data;
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    onMounted(() => {
      fetchData();
    });
    return { itemData, client, toast };
  },
  data() {
    return {
      reviewText: "",
      starRating: 0,
    };
  },
  props: {
    id: String,
    profileId: String,
  },
  methods: {
    async submitReview() {
      try {
        await this.client.post(`/review/${this.id}`, {
          profileId: this.profileId,
          reviewText: this.reviewText,
          starRating: this.starRating,
        });

        this.toast({
          title: "Review submitted successfully!",
        });
        this.reviewText = "";
        this.starRating = 0;
      } catch (error) {
        this.toast({
          title: "Failed to submit review",
        });
      }
    },
    async getReview() {
      const response = await this.client.get(`/menus?name=${this.id}`);
      console.log(response);
    },
  },
  components: { MenuItem, StarRating },
};
</script>

<style scoped>
.review-page {
  display: flex;
  flex-direction: column;
  max-width: 393px;
  gap: 16px;
}

.review-title {
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/3/Bold */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px; /* 150% */
}

.review-item-container {
  display: flex;
  flex-direction: column;
  align-items: center;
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
