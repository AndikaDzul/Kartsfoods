<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center">
    <div class="row w-100 align-items-center">

      <!-- Bagian kiri -->
      <div class="col-md-6 text-section text-center text-md-start mb-4 mb-md-0">
        <h1 class="fw-bold text-white title-shadow">
          Satu Aplikasi Web POS<br />untuk Semua Kebutuhan Bisnis
        </h1>
        <p class="text-light mt-3 lead-shadow">
          Kelola bisnis lebih mudah, cepat, dan efisien hanya dengan satu aplikasi.
        </p>

        <!-- Tombol -->
        <div class="d-flex gap-3 justify-content-center justify-content-md-start mt-4">
          <button class="btn btn-light px-4 rounded-3 fw-bold" @click="goToDemo">
            Jadwalkan Demo
          </button>

          <button
            class="btn btn-outline-light px-4 rounded-3 fw-bold d-flex align-items-center gap-2"
            @click="openWhatsApp"
          >
            <i class="fab fa-whatsapp fs-5"></i> WhatsApp Kami
          </button>
        </div>

        <!-- Font Awesome -->
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />

        <!-- QR -->
        <div class="qr-section mt-5 text-center">
          <h4 class="text-white fw-bold mb-3">📱 Akses Cepat via QR Code</h4>
          <div class="d-flex flex-column align-items-center gap-4">
            <div>
              <h6 class="text-light">🔐 Login</h6>
              <qrcode-vue :value="`${baseUrl}/login`" :size="140" level="H" />
            </div>
            <div>
              <h6 class="text-light">🍔 Foods</h6>
              <qrcode-vue :value="`${baseUrl}/foods`" :size="140" level="H" />
            </div>
          </div>
        </div>
      </div>

      <!-- Bagian kanan form login -->
      <div class="col-md-6 d-flex justify-content-center">
        <div class="card login-card shadow-lg p-4 rounded-4">

          <!-- Logo Restoran -->
          <div class="text-center mb-3">
            <img :src="logo" alt="Logo" class="login-logo" />
          </div>

          <h3 class="text-warning fw-bold text-center mb-3 title-shadow">
            🔐 Login Customer
          </h3>

          <form @submit.prevent="login">
            <div class="mb-3 text-start">
              <label class="form-label text-light">Email</label>
              <input
                type="email"
                v-model="email"
                class="form-control rounded-3 input-dark"
                placeholder="Masukkan email"
                required
              />
            </div>

            <div class="mb-3 text-start">
              <label class="form-label text-light">Password</label>
              <input
                type="password"
                v-model="password"
                class="form-control rounded-3 input-dark"
                placeholder="Masukkan password"
                required
              />
            </div>

            <button
              type="submit"
              class="btn btn-gold w-100 rounded-3 py-2 fw-bold"
              :disabled="loading"
            >
              Login
            </button>
          </form>

          <p class="mt-3 text-center text-light">
            Belum punya akun?
            <router-link to="/signup" class="fw-bold text-warning text-decoration-none">
              Daftar di sini
            </router-link>
          </p>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-warning" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script>
import QrcodeVue from "qrcode.vue";
import Logo from "@/assets/images/karts-foods.png"; // ← IMPORT GAMBAR

export default {
  name: "LoginView",
  components: { QrcodeVue },
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      backendUrl: "https://backend-kulineran-complited.vercel.app",
      baseUrl: "https://backend-kulineran-complited.vercel.app",
      logo: Logo, 
    };
  },
  methods: {
    async login() {
      this.loading = true;
      try {
        const res = await fetch(`${this.backendUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: this.email,
            password: this.password,
          }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Login gagal");

        localStorage.setItem("auth", data.access_token);
        localStorage.setItem("user", JSON.stringify(data.user));
        this.$router.push("/home");
      } catch (err) {
        alert(err.message);
      } finally {
        this.loading = false;
      }
    },
    openWhatsApp() {
      const phone = "6281234567890";
      const message = encodeURIComponent(
        "Halo! Saya tertarik untuk menjadwalkan demo aplikasi POS Anda."
      );
      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    },
    goToDemo() {
      this.$router.push("/demo");
    },
  },
};
</script>

<style scoped>
/* 🌆 Background ala restoran premium */
.login-wrapper {
  min-height: 100vh;
  padding: 40px;
  background: radial-gradient(circle at top, #5a381e, #2b1b12 70%);
}

/* ✨ Shadow untuk teks */
.title-shadow {
  text-shadow: 0 3px 12px rgba(0,0,0,0.6);
}
.lead-shadow {
  text-shadow: 0 2px 8px rgba(0,0,0,0.5);
}

/* 🥃 Card login glassmorphism dark */
.login-card {
  width: 100%;
  max-width: 420px;
  background: rgba(45, 28, 18, 0.55);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.6);
  animation: fadeIn 0.8s ease;
}

/* Logo */
.login-logo {
  width: 95px;
  height: 95px;
  object-fit: contain;
  filter: drop-shadow(0 0 8px rgba(255, 180, 60, 0.6));
}

/* 🥇 Gold Button */
.btn-gold {
  background: linear-gradient(90deg, #c89b3c, #e8c87b);
  color: #2b1b12;
  border: none;
  transition: 0.3s ease;
}
.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(255, 215, 140, 0.45);
}

/* Input dark */
.input-dark {
  background: rgba(255,255,255,0.05);
  color: white;
  border: 1px solid rgba(255,255,255,0.15);
}
.input-dark::placeholder {
  color: #d9c2a9;
}

/* QR Section */
.qr-section {
  background: rgba(255,255,255,0.1);
  padding: 20px;
  border-radius: 12px;
  width: fit-content;
  margin: 0 auto;
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255,255,255,0.15);
}

/* Overlay */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.65);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

/* Animasi */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
