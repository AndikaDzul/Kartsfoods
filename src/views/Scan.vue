<template>
  <div class="container mt-5">
    <h3>📷 Scan QR Code Produk</h3>

    <!-- Kamera aktif -->
    <div v-if="!scanned" class="mt-3 text-center">
      <qrcode-stream
        :constraints="{ facingMode: 'environment' }"
        @decode="onDecode"
        @init="onInit"
        class="scanner"
      />
      <p class="mt-2 text-muted">Arahkan kamera ke QR Code produk</p>

      <div v-if="error" class="alert alert-danger mt-3">
        {{ error }}
      </div>
    </div>

    <!-- Hasil scan -->
    <div v-if="scanned" class="mt-3 alert alert-success">
      ✅ Produk berhasil ditambahkan ke keranjang:
      <strong>{{ product.nama }}</strong>
    </div>

    <button
      v-if="scanned"
      class="btn btn-primary mt-3"
      @click="scanAgain"
    >
      🔄 Scan Lagi
    </button>
  </div>
</template>

<script>
import { QrcodeStream } from "qrcode-reader-vue3";

export default {
  name: "ScanPage",
  components: { QrcodeStream },
  data() {
    return {
      scanned: false,
      product: null,
      error: null,
    };
  },
  methods: {
    async onInit(promise) {
      try {
        await promise;
        console.log("✅ Kamera siap digunakan");
      } catch (err) {
        if (err.name === "NotAllowedError") {
          this.error = "❌ Akses kamera ditolak. Silakan izinkan kamera di browser HP.";
        } else if (err.name === "NotFoundError") {
          this.error = "❌ Kamera tidak ditemukan di perangkat ini.";
        } else if (err.name === "NotReadableError") {
          this.error = "❌ Kamera sedang digunakan aplikasi lain.";
        } else if (err.name === "NotSupportedError") {
          this.error = "❌ Browser HP tidak mendukung kamera.";
        } else {
          this.error = "❌ Terjadi error: " + err.message;
        }
      }
    },

    onDecode(result) {
      console.log("📌 Hasil scan:", result);
      try {
        const item = JSON.parse(result); // QR berisi JSON
        this.addToCart(item);
      } catch {
        const item = {
          id: result,
          nama: "Produk " + result,
          harga: 10000,
          jumlah: 1,
        };
        this.addToCart(item);
      }
    },

    addToCart(item) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const index = cart.findIndex((i) => i.id === item.id);

      if (index >= 0) {
        cart[index].jumlah += 1;
      } else {
        item.jumlah = 1;
        cart.push(item);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      this.product = item;
      this.scanned = true;
    },

    scanAgain() {
      this.scanned = false;
      this.product = null;
    },
  },
};
</script>

<style scoped>
.scanner {
  width: 100%;
  max-width: 400px;
  height: 300px;
  border: 3px dashed #0d6efd;
  border-radius: 12px;
  margin: 0 auto;
}
</style>
