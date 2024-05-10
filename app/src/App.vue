<template>
  <div>
    <Toaster />
    <router-view></router-view>
    <NavigationMenu></NavigationMenu>
    <!-- <div class="settings-icon" @click="toggleDevMenu">
      <label>
        <CheckboxRoot v-model:checked="showDevMenu" class="CheckboxRoot">
          <CheckboxIndicator class="CheckboxIndicator">
            <Icon icon="radix-icons:check" />
          </CheckboxIndicator>
        </CheckboxRoot>
        <span class="Label"> View dev settings </span>
      </label>
    </div>
    <div v-if="showDevMenu" class="dev-menu">
      <CheckboxRoot v-model:checked="llmEnabed" @click="setLlm">
        <CheckboxIndicator class="CheckboxIndicator">
          <Icon icon="radix-icons:check" />
        </CheckboxIndicator>
        Enable LLM
      </CheckboxRoot>
    </div> -->
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import NavigationMenu from "./components/NavigationMenu.vue";
import { CheckboxIndicator, CheckboxRoot } from "radix-vue";
import { Icon } from "@iconify/vue";
import { useAxios } from "./axiosPlugin";
import { Toaster } from "@/components/ui/toast";

const showDevMenu = ref(false);
const llmEnabed = ref(false);

const client = useAxios();

const toggleDevMenu = () => {
  showDevMenu.value = !showDevMenu.value;
};

const setLlm = async () => {
  llmEnabed.value = !llmEnabed.value;
  await client.patch(`/dev/setLlm`, {
    isEnabled: llmEnabed.value,
  });
};
</script>

<style scoped>
.settings-icon {
  position: fixed;
  top: 20px;
  right: 20px;
  cursor: pointer;
}

.dev-menu {
  position: fixed;
  top: 60px; /* Adjust as needed */
  right: 20px;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
</style>
