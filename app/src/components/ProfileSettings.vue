<script setup lang="ts">
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import { useAxios } from "../axiosPlugin";

let displayName = "";

const client = useAxios();

const props = defineProps({
  id: String,
  popoverOpen: Boolean,
});

const emits = defineEmits(["profileUpdated"]);

const updateDisplayName = async () => {
  if (displayName) {
    const response = await client.patch(`/user/profile/${props.id}`, {
      displayName: displayName,
    });
    console.log(response.data);
    emits("profileUpdated", response.data);
  }
};

const updateAvatar = async (avatarUri: string) => {
  const response = await client.patch(`/user/profile/${props.id}`, {
    avatar: avatarUri,
  });
  console.log(response.data);
  emits("profileUpdated", response.data);
};

const avatarList = ["cat", "dog", "turtle"];
</script>

<template>
  <Popover :open="popoverOpen">
    <PopoverTrigger as-child>
      <slot name="button"> Fallback </slot>
    </PopoverTrigger>
    <PopoverContent class="w-100 p-4 bg-white">
      <div class="grid gap-4">
        <div class="space-y-2">
          <h4 class="font-medium leading-none">User settings</h4>
          <p class="text-sm text-muted-foreground">
            Update your personal information here
          </p>
        </div>
        <div class="grid gap-2">
          <div class="grid grid-cols-3 items-center gap-4">
            <Label for="displayName">Display Name</Label>
            <Input
              id="displayName"
              type="text"
              default-value="100%"
              class="col-span-2 h-8"
              @keyup.enter="updateDisplayName()"
              v-model="displayName"
            />
          </div>
        </div>
        <div class="grid gap-2">
          <div class="grid grid-cols-4 items-center gap-4">
            <Label for="displayName">Avatars</Label>
            <div v-for="name in avatarList" :key="name">
              <img
                :src="`/avatars/${name}.jpeg`"
                alt="Avatar"
                class="avatar"
                @click="updateAvatar(`/avatars/${name}.jpeg`)"
              />
            </div>
          </div>
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>

<style scoped>
.avatar {
  display: flex;
  width: 64px;
  height: 64px;

  border-radius: var(--radius);
  cursor: pointer;
}

.avatar:hover {
  transform: scale(1.02);
}
</style>
