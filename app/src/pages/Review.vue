<template>
  <div class="review-page">
    <h1>Write a Review</h1>
    <form @submit.prevent="submitReview">
      <div class="form-group">
        <label for="reviewText">Review: {{ id }}</label>
        <textarea
          id="reviewText"
          v-model="reviewText"
          rows="5"
          cols="50"
        ></textarea>
      </div>
      <div class="form-group">
        <label for="starRating">Rating:</label>
        <!-- <star-rating v-model="starRating" :star-size="30" :read-only="false"></star-rating> -->
        {{ starRating }}
      </div>
      <button type="submit">Submit Review</button>
    </form>
  </div>
</template>

<script lang="ts">
// import StarRating from 'vue-star-rating';

export default {
  name: "ReviewPage",
  // components: {
  //   StarRating
  // },
  data() {
    return {
      reviewText: "",
      starRating: 0, // Initial star rating
    };
  },
  props: {
    id: String,
  },
  methods: {
    submitReview() {
      // Send review data to server or perform other actions
      console.log("Review Text:", this.reviewText);
      console.log("Star Rating:", this.starRating);
      // Reset form after submission if needed
      this.reviewText = "";
      this.starRating = 0;
    },
  },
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
