<template>
  <div class="container mt-5" style="max-width: 400px">
    <h2 class="mb-4 text-center">Login</h2>
    <form @submit.prevent="login">
      <div class="mb-3">
        <label>Email</label>
        <input type="email" v-model="email" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Password</label>
        <input type="password" v-model="password" class="form-control" required />
      </div>
      <button type="submit" class="btn btn-success w-100" :disabled="loading">
        Login
      </button>
    </form>
    <p class="mt-3 text-center">
      Belum punya akun? 
      <router-link to="/signup">Daftar di sini</router-link>
    </p>

    <!-- Overlay Loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      backendUrl: "http://192.168.1.5:3000" //  ganti dengan IP PC/Laptop
    };
  },
  methods: {
    async login() {
      this.loading = true;
      try {
        const res = await fetch(`${this.backendUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, password: this.password })
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Login gagal");

        localStorage.setItem("auth", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // redirect ke home
        this.$router.push("/home");
      } catch (err) {
        alert(err.message);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style scoped>
/* Overlay loading */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}
</style>
