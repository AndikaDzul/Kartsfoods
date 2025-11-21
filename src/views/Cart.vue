<template>
  <div class="container mt-5 cart-page">
    <h3 class="mb-4 text-center">🛒 Keranjang Belanja</h3>

    <div v-if="cart.length === 0" class="alert alert-warning text-center shadow-sm">
      Keranjang masih kosong. 🍽️
    </div>

    <div class="mb-3 text-start">
      <button class="btn btn-outline-dark" @click="$router.back()">⬅️ Kembali</button>
    </div>

    <!-- Tabel Cart -->
    <div v-if="cart.length > 0" class="table-responsive">
      <table class="table table-striped table-hover shadow-sm align-middle text-center">
        <thead class="table-dark">
          <tr>
            <th>Produk</th>
            <th>Jumlah</th>
            <th>No Meja</th>
            <th>Keterangan</th>
            <th>Harga</th>
            <th>Total</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in cart" :key="index">
            <td class="text-start">
              <strong>{{ item.nama }}</strong>
            </td>
            <td>
              <input
                type="number"
                v-model.number="item.jumlah"
                class="form-control form-control-sm"
                min="1"
                @change="simpanCart"
              />
            </td>
            <td>
              <!-- Tampilan nomor meja keren -->
              <div class="meja-cart">
                <span class="badge bg-primary" @click="ubahNoMeja(item)">
                  Meja {{ item.noMeja || '–' }}
                </span>
              </div>
            </td>
            <td>
              <input
                type="text"
                v-model="item.keterangan"
                class="form-control form-control-sm"
                @change="simpanCart"
              />
            </td>
            <td>{{ formatRupiah(item.harga) }}</td>
            <td>{{ formatRupiah(item.harga * item.jumlah) }}</td>
            <td>
              <button class="btn btn-danger btn-sm" @click="hapusItem(index)">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Total Harga -->
    <div v-if="cart.length > 0" class="text-end fs-5 fw-bold mt-3 mb-4">
      💰 Total Semua: <span class="text-success">{{ formatRupiah(totalHarga) }}</span>
    </div>

    <!-- Metode Pembayaran -->
    <div v-if="cart.length > 0" class="card shadow-sm p-3 mb-3">
      <h5 class="mb-3">💳 Metode Pembayaran</h5>
      <select v-model="metodePembayaran" class="form-select mb-3">
        <option disabled value="">-- Pilih Metode --</option>
        <option value="QRIS">QRIS</option>
        <option value="CASH">Bayar ke Kasir</option>
      </select>

      <div v-if="metodePembayaran === 'QRIS'" class="text-center mb-3">
        <p class="text-muted">Silakan scan QRIS berikut untuk membayar:</p>
        <img :src="qrisPng" alt="QRIS Pembayaran" class="qris-image mb-2" />
        <p class="text-muted">{{ qrisUrl }}</p>
      </div>

      <button
        class="btn btn-success w-100 mt-2"
        @click="beliSekarang"
        :disabled="!metodePembayaran"
      >
        ✅ Beli Sekarang
      </button>
    </div>

    <!-- MODAL PESANAN BERHASIL -->
    <div v-if="showSuccessModal" class="success-overlay">
      <div class="success-card animate-pop">
        <div class="success-icon">✔</div>
        <h3 class="success-title">Pesanan Berhasil!</h3>
        <p class="success-message">Pesanan kamu sudah dikirim ke kasir 📢</p>
        <button class="close-btn" @click="closeSuccessModal">Tutup</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CartPage",
  data() {
    return {
      cart: JSON.parse(localStorage.getItem("cart")) || [],
      metodePembayaran: "",
      backendUrl: "https://backend-kulineran-complited.vercel.app",
      user: JSON.parse(localStorage.getItem("user")) || { name: "Guest" },
      qrisUrl: "https://link-qris-kulineran.netlify.app",
      qrisPng: require("@/assets/images/qris.png"),
      successVoiceUrl: require("@/assets/audio/audiopesanan.mp3"),
      showSuccessModal: false,
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((t, i) => t + i.harga * i.jumlah, 0);
    },
  },
  methods: {
    formatRupiah(x) {
      return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(x);
    },

    simpanCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },

    hapusItem(index) {
      if (confirm("Yakin ingin menghapus item ini?")) {
        this.cart.splice(index, 1);
        this.simpanCart();
      }
    },

    // Ubah nomor meja dengan prompt
    ubahNoMeja(item) {
      const no = prompt("Masukkan nomor meja:", item.noMeja || "");
      if (no && parseInt(no) > 0) {
        item.noMeja = parseInt(no);
        this.simpanCart();
      }
    },

    playSuccessSound() {
      const audio = new Audio(this.successVoiceUrl);
      audio.preload = "auto";
      audio.volume = 1.0;
      audio.play().catch(() => {});
    },

    openSuccessModal() {
      this.showSuccessModal = true;
      setTimeout(() => {
        this.showSuccessModal = false;
      }, 2500);
    },

    closeSuccessModal() {
      this.showSuccessModal = false;
    },

    async beliSekarang() {
      if (!this.metodePembayaran) return alert("Pilih metode pembayaran!");
      if (this.cart.some((i) => !i.noMeja)) return alert("Semua item harus memiliki nomor meja!");

      const orderData = {
        customerName: this.user.name || "Guest",
        amount: this.totalHarga,
        metodePembayaran: this.metodePembayaran,
        items: this.cart.map((item, idx) => ({
          ...item,
          id: item.id || idx,
          keterangan: item.keterangan || "",
          noMeja: item.noMeja,
        })),
        createdAt: new Date(),
      };

      try {
        const res = await fetch(`${this.backendUrl}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        });
        if (!res.ok) throw new Error("Backend error");
        const savedOrder = await res.json();

        window.dispatchEvent(new CustomEvent("order-placed", { detail: savedOrder }));

        localStorage.removeItem("cart");
        this.cart = [];
        this.metodePembayaran = "";

        this.playSuccessSound();
        this.openSuccessModal();

      } catch (err) {
        console.error(err);
        alert("Gagal memesan. Pastikan backend berjalan dan CORS sudah diizinkan.");
      }
    },
  },
};
</script>

<style scoped>
.cart-page {
  max-width: 900px;
  margin: auto;
}

.table-responsive {
  overflow-x: auto;
}

.qris-image {
  width: 180px;
  height: 180px;
  object-fit: contain;
  border: 1px solid #ccc;
  border-radius: 8px;
}

/* ========================= */
/* BADGE NOMOR MEJA */
.meja-cart .badge {
  cursor: pointer;
  font-size: 0.9rem;
  padding: 0.5rem 0.75rem;
  transition: 0.3s;
}
.meja-cart .badge:hover {
  transform: scale(1.1);
  box-shadow: 0 3px 8px rgba(0,0,0,0.2);
}
.meja-cart .badge.bg-primary {
  background-color: #007bff;
  color: #fff;
}
.meja-cart .badge.bg-secondary {
  background-color: #6c757d;
  color: #fff;
}

/* ========================= */
/* MODAL KEREN PESANAN */
.success-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}
.success-card {
  background: white;
  width: 330px;
  padding: 25px 20px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}
.success-icon {
  width: 80px;
  height: 80px;
  margin: auto;
  background: #28a745;
  color: white;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 40px;
  box-shadow: 0 0 15px rgba(40, 167, 69, 0.7);
}
.success-title {
  margin-top: 15px;
  font-size: 24px;
  font-weight: 700;
}
.success-message {
  font-size: 15px;
  color: #666;
  margin-bottom: 20px;
}
.close-btn {
  background: #28a745;
  color: white;
  padding: 10px 22px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  cursor: pointer;
  transition: 0.2s;
}
.close-btn:hover {
  background: #218838;
}
@keyframes pop {
  0% { transform: scale(0.5); opacity: 0; }
  70% { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(1); }
}
.animate-pop {
  animation: pop 0.3s ease;
}
</style>
