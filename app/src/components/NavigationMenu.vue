
<script lang="ts">
export default {
  name: 'NavigationMenu',
};

</script>
<template>
  <nav class="navbar">
    <ul class="nav-list">
      <li><router-link to="/search">Search</router-link></li>
      <li><router-link to="/browse">Browse</router-link></li>
      <li><router-link to="/account">Account</router-link></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed; /* Position the navbar */
  bottom: 0; /* Align it to the bottom of the screen */
  left: 0; /* Align it to the left edge of the screen */
  width: 100%; /* Make it take up the entire width of the screen */
  background-color: #333;
}

.nav-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: space-around; /* Distribute the items evenly along the navbar */
}

.nav-list li {
  display: inline-block;
}

.nav-list li a {
  color: white;
  text-decoration: none;
  font-size: 24px;
}

.nav-list li a:hover {
  text-decoration: underline;
}
</style>
