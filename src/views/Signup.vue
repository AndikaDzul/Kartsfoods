<template>
  <div class="signup-wrapper">
    <div class="signup-card">

      <h2 class="signup-title text-center mb-4"> Signup Customer</h2>

      <form @submit.prevent="signup">
        <div class="mb-3">
          <label class="form-label text-light">Email</label>
          <input type="email" v-model="email" class="form-control input-dark" required />
        </div>

        <div class="mb-3">
          <label class="form-label text-light">Password</label>
          <input type="password" v-model="password" class="form-control input-dark" required />
        </div>

        <button type="submit" class="btn btn-gold w-100" :disabled="loading">
          Daftar Sekarang
        </button>
      </form>

      <p class="mt-3 text-center text-light">
        Sudah punya akun? 
        <router-link to="/login" class="gold-link">Login di sini</router-link>
      </p>
    </div>

    <!-- Overlay Loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-warning" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Popup Akun Berhasil Dibuat -->
    <div v-if="successPopup" class="popup-overlay">
      <div class="popup-card">
        <h3 class="text-gold mb-2">🎉 Akun Berhasil Dibuat!</h3>
        <p class="text-light">Sekarang kamu bisa login dan mulai menggunakan layanan kami.</p>
        <button class="btn btn-gold mt-3 w-100" @click="goLogin">Ke Halaman Login</button>
      </div>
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
      loading: false,
      successPopup: false,
      backendUrl: "https://backend-kulineran-complited.vercel.app"
    };
  },
  methods: {
    async signup() {
      if (!this.email || !this.password) return alert("Email & password wajib diisi!");
      this.loading = true;

      try {
        const res = await fetch(`${this.backendUrl}/auth/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: this.email,
            password: this.password
          })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Signup gagal");

        // Tampilkan popup berhasil
        this.successPopup = true;
      } catch (err) {
        alert(err.message);
      } finally {
        this.loading = false;
      }
    },

    goLogin() {
      this.successPopup = false;
      this.$router.push("/login");
    }
  }
}
</script>

<style scoped>
/* Background mewah */
.signup-wrapper {
  min-height: 100vh;
  background: radial-gradient(circle at top, #5a381e, #2b1b12 75%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
}

/* Card Signup */
.signup-card {
  width: 100%;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.04);
  padding: 30px;
  border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  animation: fadeIn 0.8s ease;
}

/* Judul mewah */
.signup-title {
  color: #ffcf70;
  font-weight: 700;
  text-shadow: 0 0 12px rgba(255, 180, 60, 0.4);
}

/* Input dark premium */
.input-dark {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.18);
}
.input-dark::placeholder {
  color: #e0c8a8;
}

/* Tombol gold */
.btn-gold {
  background: linear-gradient(90deg, #c69d3a, #f3d288);
  color: #2b1b12;
  border: none;
  padding: 10px;
  font-weight: 700;
  border-radius: 8px;
  transition: 0.3s ease;
}
.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 215, 120, 0.45);
}

/* Link emas */
.gold-link {
  color: #ffcf70 !important;
  font-weight: bold;
  text-decoration: none;
}

/* Overlay loading */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

/* Popup sukses */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(4px);
  background: rgba(0,0,0,0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000;
}

.popup-card {
  background: #3b2619;
  padding: 25px;
  width: 90%;
  max-width: 360px;
  border-radius: 14px;
  text-align: center;
  color: white;
  border: 1px solid rgba(255, 215, 120, 0.3);
  box-shadow: 0 0 20px rgba(255, 190, 90, 0.35);
  animation: popIn 0.4s ease;
}

.text-gold {
  color: #ffcf70;
}

/* Animasi */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes popIn {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}
</style>
