<script lang="ts">
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FullButton from "./FullButton.vue";
import TextField from "./TextField.vue";

import { MenuItemShared } from "clink/shared/types";
import { useAxios } from "../axiosPlugin";

export default {
  data() {
    return {
      inputText: "",
      menuItems: null as MenuItemShared[] | null, // This seems jank af
      client: useAxios(),
    };
  },
  props: {
    label: {
      type: String,
      required: true,
    },
    icon: {
      type: Function, // This probably shouldn't be a function, but the icon is FunctionComponent type
      required: false,
    },
    profileId: String, // This can be null
  },
  components: {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    Label,
    Input,
    FullButton,
    TextField,
  },
  methods: {
    async getRestaurant() {
      const response = await this.client.get(`/menus?name=${this.inputText}`);
      console.log(response.data[0]);
      this.menuItems = response.data[0].menuItems;
      //return response.data[0].menu_items;
    },
    updateString(input: string) {
      const words = input.toLowerCase().split(" ");

      const formattedWords = words.map((word) => {
        return word.charAt(0).toUpperCase() + word.slice(1);
      });

      return formattedWords.join(" ");
    },
    openReviewPage(menuId: string) {
      this.$router.push({
        path: `/profile/${this.profileId}/review/${menuId}`,
      });
    },
  },
};
</script>

<template>
  <div class="dialog-root">
    <Dialog>
      <DialogTrigger class="btn btn-primary btn-block">
        {{ label }}
      </DialogTrigger>
      <DialogContent
        class="w-[calc(100%-32px)] max-w-[361px] gap-4 rounded-lg p-5 sm:rounded-lg"
      >
        <DialogHeader class="pr-8 text-left">
          <DialogTitle class="text-card-title">{{ label }}</DialogTitle>
          <DialogDescription class="text-caption">
            Find a restaurant, then pick the drink you want to review.
          </DialogDescription>
        </DialogHeader>
        <div class="search-row">
          <Label for="restaurant" class="form-label">Restaurant name</Label>
          <Input
            id="restaurant"
            v-model="inputText"
            placeholder="e.g. Prost"
            class="h-11 text-base"
          />
        </div>
        <div v-if="menuItems" class="menu-list">
          <h2 class="menu-list-title">Menu items</h2>
          <ul>
            <li v-for="item in menuItems" :key="item._id">
              <button
                type="button"
                class="line-item"
                @click="openReviewPage(item.reviewId!)"
              >
                {{ updateString(item.name) }}
              </button>
            </li>
          </ul>
        </div>
        <DialogFooter>
          <FullButton :onClick="getRestaurant" label="Find menu"></FullButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>

<style scoped>
.dialog-root {
  display: flex;
  align-self: stretch;
}

.search-row {
  display: flex;
  flex-direction: column;
}

.menu-list {
  max-height: 30vh;
  overflow-y: auto;
  margin: 0 calc(-1 * var(--space-2));
}

.menu-list-title {
  margin: 0 var(--space-2) var(--space-1);
  font: var(--text-caption);
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.line-item {
  display: block;
  width: 100%;
  padding: 10px var(--space-2);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text);
  font: var(--text-body);
  text-align: left;
  cursor: pointer;
}

.line-item:hover {
  background-color: var(--color-surface-hover);
}
</style>
