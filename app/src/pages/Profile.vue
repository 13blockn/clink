<template>
  <div class="account-page">
    <div class="header">
      <img
        src="../assets/radix-icons/arrow-left.svg"
        style="width: 32px; height: 32px; cursor: pointer"
        @click="returnToSearch"
      />
      <span class="header-text"> Profile </span>
      <ProfileSettings
        :id="id"
        :popoverOpen="popoverOpen"
        @profileUpdated="updateProfile($event)"
      >
        <template #button>
          <img
            src="../assets/radix-icons/gear.svg"
            style="width: 32px; height: 32px; cursor: pointer"
            @click="openPopover(true)"
          />
        </template>
      </ProfileSettings>
    </div>
    <div class="profile-container">
      <div class="user-info">
        <img :src="profilePhoto" alt="Profile Photo" class="profile-photo" />
        <div class="profile-info">
          <span class="display-name"> {{ displayName }}</span>
          <div class="profile-data">
            <span class="profile-text"> {{ posts }} Reviews</span>
            <span class="divider"></span>
            <span class="profile-text"> {{ followers }} Followers</span>
            <span class="divider"></span>
            <span class="profile-text"> {{ following }} Following</span>
          </div>
        </div>
      </div>
      <ClinkDialog label="Post New Review" :profileId="id"></ClinkDialog>
    </div>
    <Tabs class="reviews-container" default-value="reviews">
      <TabsList class="tabs">
        <TabsTrigger class="tab-trigger" value="reviews"
          >My Reviews</TabsTrigger
        >
        <TabsTrigger class="tab-trigger" value="following"
          >Following</TabsTrigger
        >
      </TabsList>
      <TabsContent class="tab-content" value="reviews">
        <div class="reviews" v-for="post in previousPosts" :key="post.id">
          <Card
            :title="post.item"
            :content="post.review"
            :description="post.restaurant"
            :rating="post.rating"
          ></Card>
        </div>
      </TabsContent>
      <TabsContent value="following">
        <div v-if="followingList.length === 0">
          You currently do not have any followers. Please reach out to the team
          to add users to your friend list
        </div>
        <div v-for="(follow, index) in followingList" :key="index">
          <div class="user-info">
            <img
              src="./profile_photo_sm.jpeg"
              alt="Profile Photo"
              class="profile-photo"
            />
            <div class="profile-info">
              <span class="display-name">
                {{ follow.userProfile.displayName }}</span
              >
              <div class="profile-data">
                <span class="profile-text">
                  {{ follow.userStats.posts }} Reviews</span
                >
                <span class="divider"></span>
                <span class="profile-text">
                  {{ follow.userStats.followers }} Followers</span
                >
                <span class="divider"></span>
                <span class="profile-text">
                  {{ follow.userStats.following }} Following</span
                >
              </div>
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import { AxiosResponse } from "axios";
import { Profile, Stats, Post } from "../../../shared/profile-types";
import FullButton from "../components/FullButton.vue";
import Card from "../components/Card.vue";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ClinkDialog from "../components/ClinkDialog.vue";
import { useAxios } from "../axiosPlugin";
import ProfileSettings from "../components/ProfileSettings.vue";
import { useRouter } from "vue-router";
import { useToast } from "@/components/ui/toast";

export default defineComponent({
  setup(props) {
    const profilePhoto = ref("");
    const username = ref("");
    const fullName = ref("");
    const followers = ref(0);
    const following = ref(0);
    const displayName = ref("");
    const posts = ref(0);
    const previousPosts = ref<Post[]>([]);
    const followingList = ref<any[]>([]);
    const client = useAxios();
    const router = useRouter();
    const { toast } = useToast();
    const popoverOpen = ref(false);
    //const code = user ? JSON.stringify(user.value, null, 2) : "";

    const fetchProfileInfo = async (id: string) => {
      const response: AxiosResponse<Profile> = await client.get(
        `/user/profile/${id}`,
      );
      profilePhoto.value = response.data.profilePhoto;
      username.value = response.data.username;
      fullName.value = response.data.fullName;
      displayName.value = response.data.displayName;
    };
    const fetchFollowerFollowingPosts = async (id: string) => {
      const response: AxiosResponse<Stats> = await client.get(
        `/user/stats/${id}`,
      );
      followers.value = response.data.followers;
      following.value = response.data.following;
      posts.value = response.data.posts;
    };
    const fetchPreviousPosts = async (id: string) => {
      const response: AxiosResponse<Post[]> = await client.get(
        `/user/posts/${id}`,
      );
      previousPosts.value = response.data;
    };

    // Fetch on tab click rather than mount
    const fetchFollowingList = async (id: string) => {
      const response: AxiosResponse<any[]> = await client.get(
        `/user/following/${id}`,
      );
      followingList.value = response.data;
    };

    const updateProfile = (profileUpdated: any) => {
      if (profileUpdated.displayName) {
        displayName.value = profileUpdated.displayName;
      }

      if (profileUpdated.profilePhoto) {
        profilePhoto.value = profileUpdated.profilePhoto;
      }

      popoverOpen.value = false;

      toast({
        title: "Successfully updated profile",
        duration: 1500,
      });
    };
    onMounted(async () => {
      let id = null;
      // Props.id becomes the string "null" I think
      if (props.id === null || props.id === undefined || props.id === "null") {
        const response = await client.get("/user/info");
        id = response.data;
        const currentPath = router.currentRoute.value.path;
        const newPath = currentPath.replace(/\/[^/]+$/, `/${id}`); // Replace null with userId
        router.replace(newPath);
        // TODO: Emite profileId update so the NavigationMenu can update
        // emits("profileId", response.data);
      } else {
        id = props.id;
      }
      await fetchProfileInfo(id);
      await fetchFollowerFollowingPosts(id);
      await fetchPreviousPosts(id);
      await fetchFollowingList(id);
    });
    return {
      profilePhoto,
      username,
      fullName,
      displayName,
      followers,
      following,
      posts,
      previousPosts,
      followingList,
      popoverOpen,
      updateProfile,
      toast,
    };
  },
  props: {
    id: String,
  },
  components: {
    FullButton,
    Card,
    Tabs,
    TabsContent,
    TabsTrigger,
    TabsList,
    ClinkDialog,
    ProfileSettings,
  },
  methods: {
    returnToSearch() {
      console.log("back icon clicked");
      this.$router.push({
        path: `/search/${this.id}`,
      });
    },
    openPopover(isEnabled: boolean) {
      this.popoverOpen = isEnabled;
    },
  },
});
</script>

<style scoped>
.account-page {
  display: flex;
  width: 393px;
  flex-direction: column;
  align-items: center;
}

.header {
  display: flex;
  padding: 16px;
  justify-content: space-between;
  align-self: stretch;

  border-bottom: 1px solid var(--Accent-color-Accent-11, #297c3b);
  background: var(--Accent-color-Accent-9, #46a758);
}

.header-text {
  color: var(--Tokens-Colors-contrast-white, #fff);
  font-family: Inter;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}
.profile-container {
  display: flex;
  padding: var(--Space-3, 12px);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--Space-3, 12px);
  align-self: stretch;

  border-bottom: 1px solid var(--Neutral-color-Neutral-6, #dddde3);
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--Space-3, 12px);
  align-self: stretch;
}
.profile-photo {
  display: flex;
  width: 64px;
  height: 64px;

  border-radius: 8px;
}

.profile-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--Space-1, 4px);
  flex: 1 0 0;
}

.display-name {
  display: flex;

  flex-direction: column;
  justify-content: center;

  color: var(--Tokens-Colors-text, #1c2024);

  /* Typography/5/Bold */
  font-family: "SF Pro";
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: 28px; /* 140% */
  letter-spacing: -0.08px;
}

.profile-data {
  display: flex;
  align-items: center;
  align-content: center;
  gap: var(--Space-1, 4px) var(--Space-2, 8px);
  align-self: stretch;
  flex-wrap: wrap;
}

.profile-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;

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

.divider {
  width: 1px;
  height: 20px;
  background: var(--Neutral-color-Neutral-Alpha-8, rgba(0, 8, 47, 0.28));
}
.reviews-container {
  padding: 12px;
}
.tabs {
  display: flex;
  height: var(--Space-7, 40px);
  align-self: stretch;
}

.tab-trigger {
  display: flex;
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
  justify-content: center;
}

.tab-content {
  display: flex;
  flex-direction: column;
  padding: var(--Space-3, 12px);
  flex-direction: column;
  align-items: center;
  gap: var(--Space-3, 12px);
  flex: 1 0 0;
  align-self: stretch;
}
</style>
