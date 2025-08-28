<template>
  <div class="home">
    <AppNavbar />

    <div class="container">
      <!-- Hero Section -->
      <Hero />

      <!-- Section Title -->
      <div class="d-flex justify-content-between align-items-center mt-4 mb-3">
        <h2 class="mb-0">Best <strong>Foods</strong></h2>
        <router-link to="/foods" class="btn btn-success">
          <i class="bi bi-eye"></i> Lihat Semua
        </router-link>
      </div>

      <!-- Produk -->
      <div class="row g-4">
        <div
          class="col-12 col-sm-6 col-md-4 col-lg-3"
          v-for="product in products"
          :key="product.id"
        >
          <CardProduct :product="product" class="h-100" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AppNavbar from "@/components/AppNavbar.vue";
import Hero from "@/components/Hero.vue";
import CardProduct from "@/components/CardProduct.vue";
import axios from "axios";

export default {
  name: "HomeView",
  components: {
    AppNavbar,
    Hero,
    CardProduct,
  },
  data() {
    return {
      products: [],
    };
  },
  methods: {
    setProducts(data) {
      this.products = data;
    },
  },
  mounted() {
    axios
      .get("http://localhost:3000/best-products")
      .then((response) => this.setProducts(response.data))
      .catch((error) => console.log(error));
  },
};
</script>

<style scoped>
.home {
  background: #f8f9fa;
  min-height: 100vh;
}

/* supaya semua card tinggi konsisten */
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
}
</style>
