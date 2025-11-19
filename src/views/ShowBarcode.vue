<template>
  <div class="container text-center mt-5">
    <h2 class="text-primary mb-3">🎯 QR Code untuk Scan</h2>

    <div class="qr-section">
      <div class="qr-item mb-4">
        <h5>🔐 Login</h5>
        <!-- QR untuk halaman login -->
        <qrcode-vue 
          :value="`${baseUrl}/login`" 
          :size="180" 
          level="H" 
        />
        <p class="mt-2 text-muted">{{ baseUrl }}/login</p>
      </div>

      <div class="qr-item">
        <h5>🍔 Foods</h5>
        <!-- QR untuk halaman foods -->
        <qrcode-vue 
          :value="`${baseUrl}/foods`" 
          :size="180" 
          level="H" 
        />
        <p class="mt-2 text-muted">{{ baseUrl }}/foods</p>
      </div>
    </div>

    <button class="btn btn-secondary mt-4" @click="goBack">← Kembali</button>
  </div>
</template>

<script>
import QrcodeVue from "qrcode.vue";

export default {
  name: "ShowBarcode",
  components: { QrcodeVue },
  data() {
    return {
      // Ganti IP berikut dengan IP komputer Sally (sama seperti yang dipakai untuk akses dari HP)
      baseUrl: "https://kulineranpos.netlify.app/",
    };
  },
  methods: {
    goBack() {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0061ff, #60efff);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.qr-section {
  background: white;
  color: black;
  border-radius: 12px;
  padding: 30px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  width: 300px;
}
.qr-item {
  border-bottom: 1px solid #ddd;
  padding-bottom: 20px;
}
.qr-item:last-child {
  border-bottom: none;
}
.text-muted {
  font-size: 0.9rem;
  color: #666 !important;
}
</style>
