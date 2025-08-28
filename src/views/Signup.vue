<template>
  <div class="container mt-5" style="max-width: 400px">
    <h2 class="mb-4 text-center">Signup</h2>
    <form @submit.prevent="signup">
      <div class="mb-3">
        <label>Email</label>
        <input type="email" v-model="email" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Password</label>
        <input type="password" v-model="password" class="form-control" required />
      </div>
      <button type="submit" class="btn btn-primary w-100">Daftar</button>
    </form>
    <p class="mt-3 text-center">
      Sudah punya akun? 
      <router-link to="/login">Login di sini</router-link>
    </p>
  </div>
</template>

<script>
export default {
  name: "SignupView",
  data() {
    return {
      email: "",
      password: ""
    }
  },
  methods: {
    async signup() {
      try {
        const res = await fetch("http://localhost:3000/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, password: this.password })
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Signup gagal");

        alert("Akun berhasil dibuat! Silakan login.");
        this.$router.push("/login");
      } catch (err) {
        alert(err.message);
      }
    }
  }
}
</script>
