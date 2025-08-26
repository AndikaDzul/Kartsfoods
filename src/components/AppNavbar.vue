<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container">
      <router-link class="navbar-brand" to="/home">Kulineran</router-link>

      <!-- Tombol Toggle untuk HP -->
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

      <!-- Menu -->
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/home">Home</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/foods">Foods</router-link>
          </li>
        </ul>

        <!-- Keranjang & Logout di sebelah kanan -->
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/cart">
              Keranjang
              <i class="bi bi-bag"></i>
              <span class="badge bg-success ms-2">{{ cartCount }}</span>
            </router-link>
          </li>
          <li class="nav-item">
            <button class="btn btn-outline-danger ms-3" @click="logout">
              <i class="bi bi-box-arrow-right"></i> Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "AppNavbar",
  data() {
    return {
      cartCount: 0,
    };
  },
  created() {
    this.updateCartCount();
    window.addEventListener("storage", this.updateCartCount);
  },
  mounted() {
    this.updateCartCount();
  },
  methods: {
    updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      this.cartCount = cart.reduce((total, item) => total + item.jumlah, 0);
    },
    logout() {
      // Hapus auth dan cart dari localStorage
      localStorage.removeItem("auth");
      localStorage.removeItem("cart");

      // Redirect ke login
      this.$router.push("/login");
    },
  },
  beforeUnmount() {
    window.removeEventListener("storage", this.updateCartCount);
  },
};
</script>

<style scoped>
.badge {
  font-size: 0.8rem;
}
</style>
