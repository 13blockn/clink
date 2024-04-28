<script setup lang="ts">
import { ref } from "vue";
import MenuItem from "../components/MenuItem.vue";
import { MenuItemShared } from "../../../shared/types";

const flavorProfiles = ref(["spicy", "sweet"]);
const menuItem = ref<MenuItemShared>({
  _id: "foo",
  name: "Drink name vibes",
  description:
    "Here is a description of an item that is really long and will hopefully get cut off at some point. Gee I don't know when that will happen. Probably aroun dhere.",
  cost: "15",
  liquor: ["gin"],
  beverageType: ["cocktail"],
  cocktailCategory: "cocktailCategory",
});
const restaurant = ref("La la Land");
</script>

<template>
  <div>
    <h1>Clink!</h1>
    <MenuItem
      :flavor-profiles="flavorProfiles"
      :item="menuItem"
      :restaurant-name="restaurant"
    ></MenuItem>
  </div>
</template>

<style scoped></style>
