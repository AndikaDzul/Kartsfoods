<template>
  <div class="hero">
    <!-- Desktop -->
    <div class="d-none d-md-block hero-desktop">
      <div class="row mt-4 align-items-center">
        <div class="col-md-6 text-white hero-text">
          <h2>
            <strong>Karts Resto</strong><br />
          </h2>
          <p class="hero-subtitle">
            Nikmati makanan eksklusif kami dengan cita rasa tinggi
          </p>
          <router-link class="btn btn-lg btn-gold" to="/foods">
            <i class="bi bi-arrow-right"></i> Pesan Sekarang
          </router-link>
        </div>
        <div class="col-md-6 text-center">
          <img :src="heroImage" class="hero-img" alt="Hero Image" />
        </div>
      </div>
    </div>

    <!-- Mobile -->
    <div class="d-sm-block d-md-none hero-mobile">
      <div class="row mt-4 align-items-center">
        <div class="col-12 text-center mb-3">
          <img :src="heroImage" class="hero-img" alt="Hero Image" />
        </div>
        <div class="col-12 text-center text-white">
          <h2>
            <strong>Karts Resto</strong><br />
            Nikmati makanan eksklusif di gadget Anda
          </h2>
          <p class="hero-subtitle">
            Pilih dan pesan makanan favorit dengan mudah
          </p>
          <router-link class="btn btn-lg btn-gold" to="/foods">
            <i class="bi bi-arrow-right"></i> Pesan Sekarang
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import heroImage from "@/assets/images/hero.png";

export default {
  name: "HeroComponent",
  data() {
    return {
      heroImage,
    };
  },
};
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
  padding: 80px 20px;
  border-radius: 15px;
  box-shadow: 0 15px 30px rgba(0,0,0,0.4);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at center, rgba(255,215,0,0.2), transparent 70%);
  transform: rotate(45deg);
}

.hero-text h2 {
  font-family: 'Georgia', serif;
  font-size: 3rem;
  font-weight: bold;
  color: #FFD700;
  text-shadow: 2px 2px 6px rgba(0,0,0,0.6);
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 20px;
  color: #f5f5f5;
}

.btn-gold {
  background-color: #FFD700;
  color: #1a1a1a;
  border: none;
  font-weight: bold;
  padding: 12px 28px;
  border-radius: 50px;
  transition: all 0.3s ease;
}

.btn-gold:hover {
  background-color: #e6c200;
  color: #000;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
}

.hero-img {
  max-width: 80%;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.5);
}

@media (max-width: 768px) {
  .hero {
    padding: 50px 10px;
  }
  .hero-text h2 {
    font-size: 2rem;
  }
  .hero-subtitle {
    font-size: 1rem;
  }
  .hero-img {
    max-width: 60%;
  }
}
</style>
