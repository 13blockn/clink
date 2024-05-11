<script setup lang="ts">
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import { useAxios } from "../axiosPlugin";

let displayName = "";

const client = useAxios();

const props = defineProps({
  id: String,
});

const emits = defineEmits(['displayNameUpdated']);

const updateDisplayName = async () => {
  if (displayName) {
    await client.patch(`/user/profile/${props.id}`, {
      displayName: displayName,
    });
    emits('displayNameUpdated', displayName);
  }
};
// defineProps({
//   button: {
//     type: Object, // Might need to be type Function
//     required: true,
//   }
// })
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <slot name="button"> Fallback </slot>
    </PopoverTrigger>
    <PopoverContent class="w-80">
      <div class="grid gap-4 bg-white">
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
      </div>
    </PopoverContent>
  </Popover>
</template>
