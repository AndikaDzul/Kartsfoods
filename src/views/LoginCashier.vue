<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center">
    <div class="row w-100 align-items-center">
      <!-- Bagian kiri -->
      <div class="col-md-6 text-section text-center text-md-start mb-4 mb-md-0">
        <h1 class="fw-bold text-white">Login Cashier</h1>
        <p class="text-light mt-3">
          Kelola bisnis lebih mudah, cepat, dan efisien hanya dengan satu aplikasi.
        </p>

        <!-- Tombol Aksi -->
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

          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          />
        </div>

        <!-- QR Code -->
        <div class="qr-section mt-5 text-center">
          <h4 class="text-white fw-bold mb-3">📱 Akses Cepat via QR Code</h4>
          <div class="d-flex flex-column align-items-center gap-4">
            <div>
              <h6 class="text-light">🔐 Login</h6>
              <qrcode-vue :value="`${baseUrl}/login-cashier`" :size="140" level="H" />
            </div>
            <div>
              <h6 class="text-light">🍔 Foods</h6>
              <qrcode-vue :value="`${baseUrl}/foods`" :size="140" level="H" />
            </div>
          </div>
        </div>
      </div>

      <!-- Form Login -->
      <div class="col-md-6 d-flex justify-content-center">
        <div class="card login-card shadow-lg p-4 rounded-4">
          <h3 class="text-primary fw-bold text-center mb-3">🔐 Login</h3>
          <form @submit.prevent="login">
            <div class="mb-3 text-start">
              <label class="form-label">Email</label>
              <input
                type="email"
                v-model="email"
                class="form-control rounded-3"
                placeholder="Masukkan email"
                required
              />
            </div>
            <div class="mb-3 text-start">
              <label class="form-label">Password</label>
              <input
                type="password"
                v-model="password"
                class="form-control rounded-3"
                placeholder="Masukkan password"
                required
              />
            </div>

            <button type="submit" class="btn btn-gradient w-100 rounded-3 py-2 fw-bold" :disabled="loading">
              Login
            </button>
          </form>

          <p class="mt-3 text-center">
            Belum punya akun?
            <router-link to="/signup" class="fw-bold text-primary text-decoration-none">
              Daftar di sini
            </router-link>
          </p>
        </div>
      </div>
    </div>

    <!-- Overlay Loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script>
import QrcodeVue from "qrcode.vue";

export default {
  name: "LoginView",
  components: { QrcodeVue },
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      backendUrl: "https://backend-kulineran-complited.vercel.app", // ✅ gunakan https://
      baseUrl: "https://backend-kulineran-complited.vercel.app",    // ✅ gunakan https://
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

        // ✅ cek response sebelum parse JSON
        const text = await res.text();
        let data;
        try {
          data = JSON.parse(text);
        } catch {
          throw new Error("Backend tidak mengirim JSON valid: " + text);
        }

        if (!res.ok) throw new Error(data.message || "Login gagal");

        // ✅ Simpan token & user
        localStorage.setItem("auth_cashier", data.access_token);
        localStorage.setItem("auth_cashier_info", JSON.stringify(data.user));

        // Redirect ke CashierDashboard
        this.$router.replace({ name: "CashierDashboard" });
      } catch (err) {
        alert(err.message);
      } finally {
        this.loading = false;
      }
    },

    openWhatsApp() {
      const phone = "6281234567890";
      const message = encodeURIComponent("Halo! Saya tertarik untuk menjadwalkan demo aplikasi POS Anda.");
      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    },

    goToDemo() {
      this.$router.push("/demo");
    },
  },
};
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  background: linear-gradient(135deg, #d1d409, #60efff);
  padding: 40px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: #ffffffee;
  backdrop-filter: blur(8px);
  border: none;
  animation: fadeIn 0.8s ease;
}

.btn-gradient {
  background: linear-gradient(90deg, #0061ff, #60efff);
  color: white;
  border: none;
}
.btn-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(96, 104, 117, 0.4);
}

.qr-section {
  background: rgba(255, 255, 255, 0.2);
  padding: 20px;
  border-radius: 12px;
  width: fit-content;
  margin: 0 auto;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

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
