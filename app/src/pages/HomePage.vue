<script setup lang="ts">
import { ref } from "vue";
import MenuItem from "../components/MenuItem.vue";
import FilterSortDrawer from "../components/FilterSortDrawer.vue";
import { MenuItemShared } from "../../../shared/types";
import ClinkDialog from "../components/ClinkDialog.vue";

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
const options = ref(["Cocktails", "Non-alcoholic", "Beer", "Wine"]);
</script>

<template>
  <div>
    <h1>Clink!</h1>
    <ClinkDialog label="testing"></ClinkDialog>
  </div>
</template>

<style scoped></style>
