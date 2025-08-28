<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div class="container">
        <router-link class="navbar-brand fw-bold" to="/home">🍽 Kulineran</router-link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link" to="/home">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/foods">Foods</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/drinks">Minuman</router-link>
            </li>
          </ul>

          <ul class="navbar-nav ms-auto align-items-center">
            <li class="nav-item me-3">
              <router-link class="nav-link position-relative" to="/cart">
                <i class="bi bi-bag"></i> Keranjang
                <span v-if="cartCount > 0" class="badge bg-success rounded-pill ms-1">
                  {{ cartCount }}
                </span>
              </router-link>
            </li>

            <li class="nav-item dropdown" v-if="user">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                👤 {{ user.name || user.email }}
              </a>
              <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                <li>
                  <router-link class="dropdown-item" to="/profile">👤 Profil Saya</router-link>
                </li>
                <li>
                  <router-link class="dropdown-item" to="/settings">⚙️ Pengaturan</router-link>
                </li>
                <li>
                  <router-link class="dropdown-item" to="/scan">📷 Scan Barcode</router-link>
                </li>
                <li>
                  <router-link
                    class="dropdown-item"
                    to="/sales-report"
                    @click.prevent="fetchSalesReport"
                  >
                    💰 Laporan Penjualan
                  </router-link>
                </li>
                <li><hr class="dropdown-divider" /></li>
                <li>
                  <button class="dropdown-item text-danger" @click="logout">🚪 Logout</button>
                </li>
              </ul>
            </li>

            <li class="nav-item" v-else>
              <router-link class="btn btn-outline-primary" to="/login">Login</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AppNavbar",
  data() {
    return {
      cartCount: 0,
      user: null,
      loading: false,
      salesReport: [],
      backendUrl: "http://192.168.1.5:3000",
    };
  },
  created() {
    this.loadUser();
    this.updateCartCount();
    window.addEventListener("storage", this.updateCartCount);
    this.restoreBackground();
    if (this.user) this.fetchSalesReport();
  },
  methods: {
    loadUser() {
      const userData = localStorage.getItem("user");
      if (userData) this.user = JSON.parse(userData);
    },
    updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      this.cartCount = cart.reduce((total, item) => total + item.jumlah, 0);
    },
    async logout() {
      this.loading = true;
      setTimeout(() => {
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
        localStorage.removeItem("cart");
        this.user = null;
        this.loading = false;
        this.$router.push("/login");
      }, 1000);
    },
    setBackground(color) {
      document.body.style.backgroundColor = color;
      localStorage.setItem("bgColor", color);
    },
    restoreBackground() {
      const savedColor = localStorage.getItem("bgColor");
      if (savedColor) document.body.style.backgroundColor = savedColor;
    },
    async fetchSalesReport() {
      try {
        this.loading = true;
        const res = await fetch(`${this.backendUrl}/orders`);
        if (!res.ok) throw new Error("Gagal mengambil laporan penjualan");
        const data = await res.json();
        this.salesReport = data;
        console.log("Laporan Penjualan:", this.salesReport);
      } catch (err) {
        console.error(err);
        alert("⚠ Terjadi kesalahan saat mengambil laporan penjualan!");
      } finally {
        this.loading = false;
      }
    },
  },
  beforeUnmount() {
    window.removeEventListener("storage", this.updateCartCount);
  },
};
</script>

<style scoped>
.badge {
  font-size: 0.7rem;
}
.dropdown-menu {
  min-width: 180px;
}
.dropdown-item {
  display: flex;
  align-items: center;
  gap: 6px;
}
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
