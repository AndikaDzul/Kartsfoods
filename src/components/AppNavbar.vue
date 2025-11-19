<template>
  <div>
    <!-- NAVBAR MEWAH -->
    <nav class="navbar navbar-expand-lg premium-navbar shadow-sm">
      <div class="container">
        
        <!-- BRAND -->
        <router-link class="navbar-brand brand-text" to="/home">
          🍽️ Kart's Foods
        </router-link>

        <button
          class="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarContent">

          <!-- MENU KIRI -->
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link premium-link" to="/home">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link premium-link" to="/foods">Foods</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link premium-link" to="/drinks">Minuman</router-link>
            </li>
          </ul>

          <!-- MENU KANAN -->
          <ul class="navbar-nav ms-auto align-items-center">

            <!-- KERANJANG -->
            <li class="nav-item me-3">
              <router-link class="nav-link premium-link position-relative" to="/cart">
                <i class="bi bi-bag"></i>
                <span
                  v-if="cartCount > 0"
                  class="badge premium-badge rounded-pill ms-1"
                >
                  {{ cartCount }}
                </span>
              </router-link>
            </li>

            <!-- DROPDOWN USER -->
            <li class="nav-item dropdown" v-if="user">
              <a
                class="nav-link dropdown-toggle premium-link"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                👤 {{ user.name || user.email }}
              </a>

              <ul class="dropdown-menu premium-dropdown dropdown-menu-end">
                <li>
                  <router-link class="dropdown-item premium-dropdown-item" to="/profile">
                    👤 Profil Saya
                  </router-link>
                </li>
                <li>
                  <router-link class="dropdown-item premium-dropdown-item" to="/settings">
                    ⚙️ Pengaturan
                  </router-link>
                </li>
                <li>
                  <router-link class="dropdown-item premium-dropdown-item" to="/scan">
                    📷 Scan Barcode
                  </router-link>
                </li>

                <li>
                  <router-link class="dropdown-item premium-dropdown-item" to="/login-cashier">
                    👨‍💼 Login Kasir
                  </router-link>
                </li>

                <li>
                  <router-link class="dropdown-item premium-dropdown-item" to="/order-history">
                    📝 Riwayat Pesanan
                  </router-link>
                </li>

                <li><hr class="dropdown-divider" /></li>

                <li>
                  <button class="dropdown-item text-danger premium-dropdown-item" @click="logout">
                    🚪 Logout
                  </button>
                </li>
              </ul>
            </li>

            <!-- JIKA BELUM LOGIN -->
            <li v-else class="nav-item">
              <router-link class="btn btn-outline-light premium-login-btn" to="/login">
                Login
              </router-link>
            </li>

          </ul>

        </div>
      </div>
    </nav>

    <!-- Overlay loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status"></div>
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
    };
  },

  created() {
    this.loadUser();
    this.updateCartCount();
    window.addEventListener("storage", this.updateCartCount);
  },

  methods: {
    loadUser() {
      const data = localStorage.getItem("user");
      if (data) this.user = JSON.parse(data);
    },

    updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      this.cartCount = cart.reduce((total, item) => total + item.jumlah, 0);
    },

    logout() {
      this.loading = true;
      setTimeout(() => {
        localStorage.removeItem("user");
        localStorage.removeItem("auth");
        localStorage.removeItem("cart");
        this.user = null;
        this.loading = false;
        this.$router.push("/login");
      }, 1000);
    },
  },

  beforeUnmount() {
    window.removeEventListener("storage", this.updateCartCount);
  },
};
</script>

<style scoped>
/* NAVBAR PREMIUM */
.premium-navbar {
  background: rgba(20, 20, 20, 0.7);
  backdrop-filter: blur(10px);
  padding: 12px 0;
}

.brand-text {
  color: #d4af37 !important;
  font-weight: 700;
  font-size: 1.3rem;
  letter-spacing: 1px;
}

/* MENU NAVBAR */
.premium-link {
  color: #f2f2f2 !important;
  font-weight: 500;
  transition: 0.3s ease;
}

.premium-link:hover {
  color: #d4af37 !important;
  text-shadow: 0 0 8px rgba(212, 175, 55, 0.7);
}

/* BADGE KERANJANG */
.premium-badge {
  background-color: #d4af37 !important;
  color: black !important;
  font-weight: bold;
}

/* DROPDOWN ITEM */
.premium-dropdown {
  background: rgba(30, 30, 30, 0.9);
  border: 1px solid #d4af37;
}

.premium-dropdown-item {
  color: #f2f2f2 !important;
}

.premium-dropdown-item:hover {
  color: #d4af37 !important;
  background-color: rgba(19, 95, 139, 0.1);
}

/* LOGIN BUTTON */
.premium-login-btn {
  border-color: #d4af37 !important;
  color: #d4af37 !important;
}

.premium-login-btn:hover {
  background-color: #d4af37 !important;
  color: rgb(10, 100, 122) !important;
}

/* MOBILE TOGGLER WARNA */
.custom-toggler {
  border-color: #d4af37 !important;
}
.custom-toggler .navbar-toggler-icon {
  filter: invert(100%);
}

/* LOADING OVERLAY */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(2px);
  background: rgba(14, 92, 194, 0.5);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
