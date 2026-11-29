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
  <div class="grid place-items-center self-stretch">
    <Dialog>
      <DialogTrigger class="dialog-trigger">
        {{ label }}
      </DialogTrigger>
      <!-- There's some default styling which is forcing me to copy all of this in -->
      <DialogContent
        class="sm:max-w-[393px] top-[50%] left-[50%] p-6 -translate-x-[50%] -translate-y-[50%] border rounded"
      >
        <DialogHeader class="flex flex-col items-center">
          <DialogTitle> {{ label }}</DialogTitle>
          <DialogDescription> Search Restaurant </DialogDescription>
        </DialogHeader>
        <div class="grid gap-4 py-4">
          <div class="grid grid-cols-4 items-center gap-4">
            <Label for="restaurant" class="text-right"> Restaurant Name </Label>
            <!-- <TextField :handle-search="getRestaurant" placeholder="Enter input"></TextField> -->
            <Input id="restaurant" v-model="inputText" class="col-span-3" />
          </div>
        </div>
        <div v-if="menuItems" class="overflow-y-auto max-h-[20vh]">
          <h2 class="text-lg font-semibold mb-2">Menu Items:</h2>
          <ul>
            <li
              v-for="item in menuItems"
              :key="item._id"
              @click="openReviewPage(item.reviewId!)"
              class="line-item"
            >
              {{ updateString(item.name) }}
            </li>
          </ul>
        </div>
        <DialogFooter>
          <FullButton :onClick="getRestaurant" label="submit"></FullButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>

<style scoped>
.dialog {
  background-color: var(--color-primary);
}

.dialog-trigger {
  display: flex;
  height: var(--Tokens-Space-button-height-4, 48px);
  padding: 0px 116px;
  justify-content: center;
  align-items: center;
  gap: var(--Space-3, 12px);
  align-self: stretch; /* This doesn't work */

  border-radius: var(--Radius-4-max, 8px);
  background: var(--color-primary);
  color: white;
}

.dialog-content-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 393px;
}

.line-item:hover {
  background-color: var(--color-surface-hover);
  cursor: pointer;
}

.icon {
  width: 24px;
  height: 24px;
}
</style>
