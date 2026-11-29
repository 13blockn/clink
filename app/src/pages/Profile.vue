<template>
  <div class="account-page">
    <div class="header">
      <button
        type="button"
        class="header-btn"
        aria-label="Back to search"
        @click="returnToSearch"
      >
        <img src="../assets/radix-icons/arrow-left.svg" alt="" />
      </button>
      <h1 class="header-text">Profile</h1>
      <ProfileSettings
        :id="id"
        :popoverOpen="popoverOpen"
        @profileUpdated="updateProfile($event)"
      >
        <template #button>
          <button
            type="button"
            class="header-btn"
            aria-label="Profile settings"
            @click="openPopover(true)"
          >
            <img src="../assets/radix-icons/gear.svg" alt="" />
          </button>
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
        <div v-for="post in previousPosts" :key="post.id">
          <Card
            :title="post.item"
            :content="post.review"
            :description="post.restaurant"
            :rating="post.rating"
          ></Card>
        </div>
      </TabsContent>
      <TabsContent class="tab-content" value="following">
        <div v-if="followingList.length === 0" class="empty-state">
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
import { Profile, Stats, Post } from "clink/shared/profile-types";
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
  width: 100%;
  flex-direction: column;
  align-items: stretch;
}

.header {
  display: flex;
  padding: var(--space-3) var(--gutter);
  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  border-bottom: 1px solid var(--color-primary-hover);
  background: var(--color-primary);
}

.header-text {
  margin: 0;
  color: var(--color-on-primary);
  font: var(--text-page-title);
}

.header-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius);
  background: transparent;
  cursor: pointer;
}

.header-btn:hover {
  background: hsl(var(--primary-foreground) / 0.15);
}

.header-btn:focus-visible {
  outline-color: var(--color-on-primary);
}

.header-btn img {
  width: 24px;
  height: 24px;
  /* The Radix icon SVGs are black; render them white on the green bar */
  filter: brightness(0) invert(1);
}
.profile-container {
  display: flex;
  padding: var(--gutter);
  flex-direction: column;
  align-items: stretch;
  gap: var(--space-4);
  align-self: stretch;

  border-bottom: 1px solid var(--color-border);
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  align-self: stretch;
}
.profile-photo {
  display: flex;
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: var(--radius);
}

.profile-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-1);
  flex: 1 0 0;
}

.display-name {
  display: flex;

  flex-direction: column;
  justify-content: center;

  color: var(--color-text);

  font: var(--text-card-title);
}

.profile-data {
  display: flex;
  align-items: center;
  align-content: center;
  gap: var(--space-1) var(--space-2);
  align-self: stretch;
  flex-wrap: wrap;
}

.profile-text {
  white-space: nowrap;
  color: var(--color-text-muted);
  font: var(--text-caption);
}

.divider {
  width: 1px;
  height: 14px;
  background: var(--color-border);
}
.reviews-container {
  padding: var(--gutter);
}
.tabs {
  display: flex;
  width: 100%;
  height: 40px;
  align-self: stretch;
}

.tab-trigger {
  display: flex;
  font: 500 14px/20px var(--font-sans);
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
  justify-content: center;
}

.tab-content {
  display: flex;
  flex-direction: column;
  padding: var(--space-4) 0 0;
  align-items: stretch;
  gap: var(--space-3);
  flex: 1 0 0;
  align-self: stretch;
}

.empty-state {
  padding-top: var(--space-4);
  font: var(--text-body);
  color: var(--color-text-muted);
}
</style>
