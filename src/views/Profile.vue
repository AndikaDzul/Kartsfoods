<template>
  <div class="container mt-5" style="max-width: 500px;">
    <h2 class="mb-4 text-center">Profil Saya</h2>

    <div class="mb-3">
      <label>Nama</label>
      <input type="text" v-model="user.name" class="form-control" readonly />
    </div>

    <div class="mb-3">
      <label>Email</label>
      <input type="email" v-model="user.email" class="form-control" readonly />
    </div>

    <router-link to="/settings" class="btn btn-primary w-100">
      Ubah Email / Password
    </router-link>
  </div>
</template>

<script>
export default {
  name: "UserProfile",
  data() {
    return {
      user: { name: "", email: "" },
    };
  },
  mounted() {
    const userData = localStorage.getItem("user");
    if (userData) this.user = JSON.parse(userData);
  },
};
</script>

<style scoped>
h2 {
  font-weight: bold;
}
</style>
