<template>
  <div class="container mt-5" style="max-width: 400px">
    <div class="card shadow p-4">
      <h2 class="mb-4 text-center text-primary">Daftar Akun Baru</h2>
      <form @submit.prevent="signup">
        <div class="mb-3">
          <label>Email</label>
          <input type="email" v-model="email" class="form-control" placeholder="Masukkan email" required />
        </div>
        <div class="mb-3">
          <label>Password</label>
          <input type="password" v-model="password" class="form-control" placeholder="Masukkan password" required />
        </div>
        <div class="mb-3">
          <label>No HP</label>
          <input type="text" v-model="phone" class="form-control" placeholder="Masukkan nomor HP" required />
        </div>
        <button type="submit" class="btn btn-success w-100">Daftar Sekarang</button>
      </form>
      <p class="mt-3 text-center text-muted">
        Sudah punya akun? 
        <router-link to="/login">Login di sini</router-link>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "SignupView",
  data() {
    return {
      email: "",
      password: "",
      phone: ""
    }
  },
  methods: {
    async signup() {
      try {
        const res = await fetch("http://localhost:3000/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: this.email,
            password: this.password,
            phone: this.phone
          })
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

<style scoped>
.card {
  border-radius: 15px;
  background: linear-gradient(145deg, #ffffff, #e6e6e6);
}
input.form-control {
  border-radius: 10px;
}
button.btn-success {
  border-radius: 50px;
  font-weight: bold;
  transition: all 0.3s ease;
}
button.btn-success:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}
</style>
