<template>
  <div class="review-page">
    <h1 class="text-page-title review-title">Write a Review</h1>
    <MenuItem
      :name="itemData?.name"
      :description="itemData?.description"
      :starRating="itemData?.averageRating"
      :numReviews="itemData?.numberOfReviews"
    ></MenuItem>
    <form class="review-form" @submit.prevent="submitReview">
      <div class="form-group">
        <label class="form-label" for="reviewText">Review</label>
        <textarea
          id="reviewText"
          class="form-control"
          v-model="reviewText"
          rows="5"
          placeholder="What did you think of this drink?"
        ></textarea>
      </div>
      <div class="form-group">
        <span class="form-label" id="starRatingLabel">Rating</span>
        <star-rating
          aria-labelledby="starRatingLabel"
          v-model:rating="starRating"
          :star-size="28"
          :padding="4"
          :active-color="starColor"
          :inactive-color="starEmptyColor"
          :read-only="false"
          :show-rating="false"
        ></star-rating>
      </div>
      <button type="submit" class="btn btn-primary btn-block">
        Submit Review
      </button>
    </form>
  </div>
</template>

<script lang="ts">
import { onMounted, ref } from "vue";
import { MenuItemReviewShared } from "clink/shared/types";
import MenuItem from "../components/MenuItem.vue";
import { useAxios } from "../axiosPlugin";

// @ts-ignore: implicit any
import StarRating from "vue-star-rating";
import { useToast } from "@/components/ui/toast";
import { themeColor } from "../utils/theme";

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
    const starColor = themeColor("--color-star", "#c27c00");
    const starEmptyColor = themeColor("--color-star-empty", "#d0d2d8");
    return { itemData, client, toast, starColor, starEmptyColor };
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
  gap: var(--space-4);
  padding: var(--gutter);
}

.review-title {
  margin: 0;
  color: var(--color-text);
}

.review-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  margin-top: var(--space-2);
}

.form-group {
  display: flex;
  flex-direction: column;
}

textarea.form-control {
  resize: vertical;
  min-height: 120px;
}
</style>
