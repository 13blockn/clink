<script lang="ts">
import { MenuItemShared } from "../../../shared/types";
import Badge from "./Badge.vue";
import RatingChip from "./RatingChip.vue";
import { useAxios } from "../axiosPlugin";
import { onMounted } from "vue";

export default {
  props: {
    item: {
      type: Object as () => MenuItemShared,
      required: false,
    },
    name: String,
    description: String,
    flavorProfiles: {
      type: Object as () => string[],
      required: false,
    },
    restaurantName: {
      type: String,
      required: false,
    },
    starRating: {
      type: Number,
      required: false,
    },
    numReviews: {
      type: Number,
      required: false,
    },
  },
  setup(props) {
    // Ensure route is not blocked if user is not logged in.
    const client = useAxios();

    // Can't do this for the review page ATM, we already are retrieving the data in the parent component
    const getReviews = async () => {
      if (props.item) {
        console.log("Has item for prop");
        const response = await client.get(`/review/${props.item.reviewId}`);
        console.log(response.data);
      }
    };
    onMounted(async () => {
      await getReviews();
    });
    return { client };
  },
  methods: {
    expandDescription() {
      // Flip the switch
      this.isExpanded = !this.isExpanded;
    },
  },
  data() {
    return { isExpanded: false };
  },
  components: { Badge, RatingChip },
};
</script>

<template>
  <div class="item-container" @click="expandDescription">
    <div class="content">
      <div class="header-row">
        <div class="header-title">{{ name }}</div>
        <RatingChip
          :starRating="starRating"
          :numReviews="numReviews"
        ></RatingChip>
      </div>
      <div class="restaurant-name">
        {{ restaurantName }}
      </div>
      <div v-if="isExpanded" class="expanded-description">
        {{ description }}
      </div>
      <div v-else class="description">
        {{ description }}
      </div>
      <div class="flavor-profile-row">
        <Badge
          v-for="badge in flavorProfiles"
          :key="badge"
          :content="badge"
        ></Badge>
      </div>
    </div>
  </div>
</template>

<style>
@import "@radix-ui/colors/grass.css";
@import "@radix-ui/colors/gray.css";
@import "@radix-ui/colors/amber.css";

.item-container {
  width: 369px; /* Fill - This probably shouldn't be specified */
  padding: 12px;
  gap: 0px;
  border-radius: 8px;
  border: 1px solid var(--gray-a6, #01012e22);
  background: var(--Panel-default, #ffffffcc);
}

.item-container:hover {
  background-color: var(--gray-a2);
}

.content {
  gap: 8px;
}

.header-row {
  display: flex;
  width: 100%;
  align-items: flex-start;
  gap: 16px;
}

.header-title {
  color: var(--Tokens-Colors-text, #1c2024);
  display: flex;
  flex: auto;
  /* Typography/4/Medium */
  font-family: "SF Pro";
  font-size: 18px;
  font-style: normal;
  font-weight: 510;
  line-height: 26px; /* 144.444% */
  letter-spacing: -0.04px;
}

.restaurant-name {
  display: flex;
  align-self: stretch;
  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/2/Regular */
  font-family: "SF Pro";
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
}

.description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  /*align-self: stretch;*/

  overflow: hidden;
  color: var(--Tokens-Colors-text, #1c2024);
  text-overflow: ellipsis;

  /* Typography/3/Light */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 274;
  line-height: 24px; /* 150% */
}
.expanded-description {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  /*align-self: stretch;*/

  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/3/Light */
  font-family: "SF Pro";
  font-size: 16px;
  font-style: normal;
  font-weight: 274;
  line-height: 24px; /* 150% */
}

.flavor-profile-row {
  display: flex;
  align-items: center;
  align-content: center;
  gap: 8px;
  align-self: stretch;
  flex-wrap: wrap;
}
</style>
