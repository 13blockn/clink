<template>
  <div class="account-page">
    <div class="profile-info">
      <img
        src="./profile_photo_sm.jpeg"
        alt="Profile Photo"
        class="profile-photo"
      />
      <h2>{{ username }}</h2>
      <p>{{ fullName }}</p>
    </div>
    <div class="follower-following-posts">
      <div class="widget">
        <h3 class="profile-stats">Followers</h3>
        <p>{{ followers }}</p>
      </div>
      <div class="widget">
        <h3 class="profile-stats">Following</h3>
        <p>{{ following }}</p>
      </div>
      <div class="widget">
        <h3 class="profile-stats">Posts</h3>
        <p>{{ posts }}</p>
      </div>
    </div>
    <div class="previous-posts">
      <h2>Previous Posts</h2>
      <ul>
        <li v-for="post in previousPosts" :key="post.id">
          {{ post.content }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import axios, { AxiosResponse } from "axios";
import { Profile, Stats } from "../../../shared/profile-types";

interface Post {
  id: number;
  content: string;
}

export default defineComponent({
  setup() {
    const profilePhoto = ref("");
    const username = ref("");
    const fullName = ref("");
    const followers = ref(0);
    const following = ref(0);
    const posts = ref(0);
    const previousPosts = ref<Post[]>([]);
    const axiosInstance = axios.create({
      baseURL: import.meta.env.VITE_SERVICE_URL,
    });
    const fetchProfileInfo = async () => {
      const response: AxiosResponse<Profile> =
        await axiosInstance.get("/user/profile");
      profilePhoto.value = response.data.profilePhoto;
      username.value = response.data.username;
      fullName.value = response.data.fullName;
    };

    const fetchFollowerFollowingPosts = async () => {
      const response: AxiosResponse<Stats> =
        await axiosInstance.get("/user/stats");
      followers.value = response.data.followers;
      following.value = response.data.following;
      posts.value = response.data.posts;
    };

    const fetchPreviousPosts = async () => {
      const response: AxiosResponse<Post[]> =
        await axiosInstance.get("/user/posts");
      previousPosts.value = response.data; // Set previous posts received from API
    };

    onMounted(async () => {
      await fetchProfileInfo();
      await fetchFollowerFollowingPosts();
      await fetchPreviousPosts();
    });

    return {
      profilePhoto,
      username,
      fullName,
      followers,
      following,
      posts,
      previousPosts,
    };
  },
});
</script>

<style scoped>
.account-page {
  /* Add styling for account page */
}
.profile-info {
  /* Add styling for profile info section */
}
.profile-photo {
  width: 250px;
  height: 250px;
  border-radius: 50%;
}
.follower-following-posts {
  display: flex;
  justify-content: space-between;
}
.widget {
  display: flex;
  flex-direction: column;
}

.profile-stats {
  margin: 0px;
}
.previous-posts {
  /* Add styling for previous posts section */
}
</style>
