<template>
  <div class="auth-wrapper">
    <div class="auth-card">

      <h2 class="auth-title mb-4">Daftar Customer</h2>

      <form @submit.prevent="signup">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input 
            type="email" 
            v-model="email" 
            class="form-control"
            placeholder="Masukkan email"
            required 
          />
        </div>

        <div class="mb-3">
          <label class="form-label">Password</label>
          <input 
            type="password" 
            v-model="password" 
            class="form-control" 
            placeholder="Masukkan password"
            required 
          />
        </div>

        <button type="submit" class="btn btn-dark w-100" :disabled="loading">
          Daftar
        </button>
      </form>

      <p class="mt-3 text-center text-muted">
        Sudah punya akun?
        <router-link to="/login" class="dark-link">Login</router-link>
      </p>
    </div>

    <!-- Overlay Loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-dark" role="status"></div>
    </div>

    <!-- Popup Berhasil -->
    <div v-if="successPopup" class="popup-overlay">
      <div class="popup-card">
        <h4 class="text-success mb-2">Akun Berhasil Dibuat</h4>
        <p class="text-muted">Silakan login untuk melanjutkan.</p>
        <button class="btn btn-dark w-100 mt-3" @click="goLogin">
          Ke Login
        </button>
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
      if (!this.email || !this.password)
        return alert("Email dan password wajib diisi!");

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
        if (!res.ok) throw new Error(data.message);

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
/* WRAPPER */
.auth-wrapper {
  min-height: 100vh;
  background: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
}

/* CARD */
.auth-card {
  width: 100%;
  max-width: 380px;
  background: #fff;
  border-radius: 12px;
  padding: 28px;
  border: 1px solid #e5e5e5;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  animation: fadeIn 0.7s ease;
}

/* TITLE */
.auth-title {
  font-weight: 700;
  color: #222;
  text-align: center;
}

/* LINK */
.dark-link {
  color: #000;
  font-weight: bold;
  text-decoration: none;
}

/* LOADING */
.overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background-color: rgba(0,0,0,0.1);
  display: flex; justify-content: center; align-items: center;
  z-index: 999;
}

/* POPUP */
.popup-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.35);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.popup-card {
  background: #fff;
  width: 90%; max-width: 360px;
  border-radius: 12px;
  padding: 22px;
  text-align: center;
  box-shadow: 0 6px 18px rgba(0,0,0,0.12);
  animation: popIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes popIn {
  from { opacity: 0; transform: scale(0.85); }
  to { opacity: 1; transform: scale(1); }
}
</style>
