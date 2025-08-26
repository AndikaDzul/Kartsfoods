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
      <button type="submit" class="btn btn-success w-100">Login</button>
    </form>
    <p class="mt-3 text-center">
      Belum punya akun? 
      <router-link to="/signup">Daftar di sini</router-link>
    </p>
  </div>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      email: "",
      password: ""
    }
  },
  methods: {
    async login() {
      try {
        const res = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, password: this.password })
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Login gagal");

        localStorage.setItem("auth", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));
        this.$router.push("/home");
      } catch (err) {
        alert(err.message);
      }
    }
  }
}
</script>
