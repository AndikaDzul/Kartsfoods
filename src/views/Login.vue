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

        <!-- QR -->
        <div class="qr-section mt-5 text-center">
          <h4 class="text-white fw-bold mb-3">📱 Akses Cepat via QR Code</h4>
          <div class="d-flex flex-column align-items-center gap-4">
            <div>
              <h6 class="text-light">Scan Barcode Nya Disini</h6>
              <!-- QR Code diarahkan langsung ke homepage -->
              <qrcode-vue :value="frontendUrl" :size="140" level="H" />
              <p class="text-light mt-2">{{ frontendUrl }}</p>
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
import Logo from "@/assets/images/karts-foods.png"; 

export default {
  name: "LoginView",
  components: { QrcodeVue },
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      backendUrl: "https://backend-kulineran-complited.vercel.app",
      frontendUrl: "https://kulineranpos.netlify.app", // ← QR Code diarahkan langsung ke homepage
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
/* 🌌 Background Blue Premium */
.login-wrapper {
  min-height: 100vh;
  padding: 40px;
  background: linear-gradient(135deg, #0a3d62, #0c2461, #1e3799);
  background-size: 300% 300%;
  animation: bgMove 10s infinite alternate;
}

/* Animasi background */
@keyframes bgMove {
  0% { background-position: left; }
  100% { background-position: right; }
}

/* ✨ Glow untuk teks */
.title-shadow {
  text-shadow: 0 3px 14px rgba(0, 183, 255, 0.8);
}
.lead-shadow {
  text-shadow: 0 3px 8px rgba(0, 162, 255, 0.6);
}

/* 💠 Card login gaya kaca biru */
.login-card {
  width: 100%;
  max-width: 420px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(15px);
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-radius: 20px;
  box-shadow: 0 10px 35px rgba(0, 100, 255, 0.35);
  animation: fadeIn 0.8s ease;
}

/* Logo */
.login-logo {
  width: 95px;
  height: 95px;
  object-fit: contain;
  filter: drop-shadow(0 0 10px rgba(0, 168, 255, 0.8));
}

/* 🌟 Blue Neon Button */
.btn-gold {
  background: linear-gradient(135deg, #1e90ff, #00a8ff);
  color: white;
  border: 0;
  transition: 0.3s ease;
}
.btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(0, 180, 255, 0.6);
}

/* Input Blue Transparent */
.input-dark {
  background: rgba(255,255,255,0.08);
  color: white;
  border: 1.5px solid rgba(255,255,255,0.25);
  border-radius: 8px;
}
.input-dark::placeholder {
  color: #c8e1ff;
}

/* 🟦 QR Section Blue Glass */
.qr-section {
  background: rgba(255,255,255,0.18);
  padding: 20px;
  border-radius: 14px;
  width: fit-content;
  margin: 0 auto;
  backdrop-filter: blur(8px);
  border: 1.5px solid rgba(255,255,255,0.25);
  box-shadow: 0 5px 18px rgba(0, 132, 255, 0.45);
}

/* Loading overlay */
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
  z-index: 9999;
}

/* Fade-in animation */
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

/* 📱 Mobile Responsive */
@media (max-width: 768px) {
  .login-wrapper {
    padding: 20px;
  }

  .text-section h1 {
    font-size: 28px;
  }

  .login-card {
    padding: 25px;
  }

  .qr-section {
    transform: scale(0.9);
  }
}
</style>
