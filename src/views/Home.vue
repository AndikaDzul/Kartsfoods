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

      <!-- 🎥 Video Best Foods -->
      <div class="video-card mb-4 text-center">
        <h4 class="fw-bold mb-3">🍽️ Nikmati Menu Andalan Kami</h4>
        <video class="video-bestfoods shadow-lg" autoplay muted loop controls>
          <source src="@/assets/images/best-foods.mp4" type="video/mp4" />
          Browser Anda tidak mendukung video.
        </video>
      </div>

      <!-- Informasi Restoran -->
      <div class="info-card mb-4 p-4">
        <div class="info-item">
          <i class="bi bi-geo-alt-fill"></i>
          <span>Jl. Prof Moch Yamien Gg. Sentosa</span>
        </div>

        <div class="info-item">
          <i class="bi bi-clock-fill"></i>
          <span>Senin - Jumat, 09.00 - 18.00</span>
        </div>

        <div class="info-item">
          <i class="bi bi-telephone-fill"></i>
          <span>0813-2223-3928</span>
        </div>

        <div class="info-item">
          <i class="bi bi-envelope-fill"></i>
          <span>dika70287@gmail.com</span>
        </div>

        <div class="info-item">
          <i class="bi bi-instagram"></i>
          <a href="https://www.instagram.com/dkzz4._?igsh=bHF5MndoMDN6emho" target="_blank">
            @Andikadzulf
          </a>
        </div>

        <div class="info-item">
          <i class="bi bi-youtube"></i>
          <a href="https://youtu.be/x02THLMXOmk?si=ZTR0MqcSJvNyusMo" target="_blank">
            Your Restaurant Channel
          </a>
        </div>
      </div>

      <!-- Hubungi Kami -->
      <div class="help-card mb-4 p-4 text-center">
        <h4 class="mb-3">Butuh informasi lebih lanjut?</h4>
        <p class="mb-4">
          Tanya tentang apa pun yang kamu butuhkan, termasuk kustomisasi aplikasi,
          harga hingga cara penggunaannya. Kami selalu ada jika kamu butuh bantuan.
        </p>
        <a
          href="https://wa.me/6281322233928"
          target="_blank"
          class="btn btn-success btn-lg"
        >
          <i class="bi bi-whatsapp"></i> Chat via WhatsApp
        </a>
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
      .catch((error) => console.error(error));
  },
};
</script>

<style scoped>
.home {
  background: #a4afb9;
  min-height: 100vh;
}

/* Video Best Foods */
.video-card {
  background: #fff;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.video-bestfoods {
  width: 100%;
  max-width: 720px;
  border-radius: 15px;
}

/* Card Info Restoran */
.info-card {
  background: linear-gradient(135deg, #28a745, #20c997);
  color: #fff;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease-in-out;
}

.info-card:hover {
  transform: translateY(-5px);
}

.info-item {
  display: flex;
  align-items: center;
  font-size: 1rem;
  margin-bottom: 12px;
}

.info-item i {
  font-size: 1.3rem;
  margin-right: 10px;
}

.info-item a {
  color: #fff;
  text-decoration: none;
  transition: color 0.2s ease-in-out;
}

.info-item a:hover {
  color: #ffe066;
}

/* Card Hubungi Kami */
.help-card {
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.help-card h4 {
  font-weight: bold;
  color: #333;
}

.help-card p {
  color: #555;
  font-size: 0.95rem;
}

.help-card .btn {
  border-radius: 30px;
  padding: 10px 25px;
  font-size: 1.1rem;
}
</style>
