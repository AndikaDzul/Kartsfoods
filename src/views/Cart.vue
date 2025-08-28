<template>
  <div class="container mt-5">
    <h3>🛒 Keranjang Belanja</h3>
    <div v-if="cart.length === 0" class="alert alert-warning">Keranjang masih kosong.</div>
<!-- Tambahkan ini tepat di atas judul halaman -->
<div class="mb-3">
  <button class="btn btn-secondary" @click="$router.back()">⬅️ Kembali</button>
</div>

    <table v-if="cart.length > 0" class="table table-bordered">
      <thead>
        <tr>
          <th>Produk</th>
          <th>Jumlah</th>
          <th>Harga</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cart" :key="item.id">
          <td>{{ item.nama }}</td>
          <td>{{ item.jumlah }}</td>
          <td>{{ formatRupiah(item.harga) }}</td>
          <td>{{ formatRupiah(item.harga * item.jumlah) }}</td>
        </tr>
      </tbody>
    </table>

    <h5 v-if="cart.length > 0" class="text-end mb-3">Total Semua: {{ formatRupiah(totalHarga) }}</h5>

    <div v-if="cart.length > 0" class="mb-3">
      <label><strong>Metode Pembayaran</strong></label>
      <select v-model="metodePembayaran" class="form-select">
        <option disabled value="">-- Pilih --</option>
        <option>DANA</option>
        <option>OVO</option>
        <option>GoPay</option>
        <option>Transfer Bank</option>
        <option>COD</option>
        <option>QRIS</option>
      </select>

      <div v-if="metodePembayaran !== 'COD' && metodePembayaran !== 'QRIS'" class="mt-2">
        <input v-model="nomorRekening" type="text" class="form-control" placeholder="Masukkan no HP / rekening" />
      </div>

      <div v-if="metodePembayaran === 'QRIS'" class="mt-3 text-center">
        <p>Scan QR ini untuk membayar:</p>
        <img :src="qrisUrl" alt="QRIS" class="img-fluid" style="max-width: 250px;" />
      </div>

      <button
        class="btn btn-primary mt-3"
        @click="beliSekarang"
        :disabled="!metodePembayaran || (metodePembayaran !== 'COD' && metodePembayaran !== 'QRIS' && !nomorRekening)"
      >
        ✅ Beli Sekarang
      </button>
    </div>

    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status"><span class="visually-hidden">Loading...</span></div>
    </div>

    <div v-if="struk" class="mt-4 p-3 border rounded struk" style="max-width:400px; margin:auto; background:#f8f9fa; font-family:monospace;">
      <div class="text-center mb-2">
        <h5>🏪Kart's Food</h5>
        <small>Jl. Prof moch yamien Gg sentosa Cianjur</small>
        <hr />
      </div>

      <div class="mb-2">
        <p>Kasir : {{ user?.name || 'Guest' }}</p>
        <p>Tanggal: {{ struk.tanggal }}</p>
        <p>Metode: {{ struk.metode }}</p>
        <p v-if="struk.noRekening">No: {{ struk.noRekening }}</p>
        <hr />
      </div>

      <div>
        <div v-for="(item, i) in struk.items" :key="i" style="display:flex; justify-content:space-between;">
          <span>{{ item.nama }} x{{ item.jumlah }}</span>
          <span>{{ formatRupiah(item.harga * item.jumlah) }}</span>
        </div>
        <hr />
      </div>

      <div style="display:flex; justify-content:space-between; font-weight:bold;">
        <span>Total Bayar</span>
        <span>{{ formatRupiah(struk.total) }}</span>
      </div>

      <div class="text-center mt-3">
        <p>Terima kasih telah berbelanja! 😊</p>
        <button class="btn btn-secondary btn-sm" @click="printStruk">🖨 Cetak Struk</button>
      </div>
    </div>
  </div>
</template>

<script>
import qrisImage from "@/assets/images/qris.png";

export default {
  name: "CartPage",
  data() {
    return {
      cart: JSON.parse(localStorage.getItem("cart")) || [],
      metodePembayaran: "",
      nomorRekening: "",
      struk: null,
      qrisUrl: qrisImage,
      backendUrl: "http://192.168.1.5:3000",
      user: JSON.parse(localStorage.getItem("user")) || { name: "Guest", email: "guest@example.com" },
      loading: false
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((total, item) => total + item.harga * item.jumlah, 0);
    }
  },
  methods: {
    formatRupiah(x) {
      return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(x);
    },

    async beliSekarang() {
      if (!this.metodePembayaran) { alert("Pilih metode pembayaran!"); return; }
      if (this.metodePembayaran !== "COD" && this.metodePembayaran !== "QRIS" && !this.nomorRekening) { alert("Masukkan nomor HP / rekening!"); return; }

      this.loading = true;
      const orderData = {
        customerName: this.user?.name || "Guest",
        amount: this.totalHarga,
        email: this.user?.email || "guest@example.com",
        phone: this.nomorRekening,
        metodePembayaran: this.metodePembayaran,
        items: this.cart
      };

      try {
        const res = await fetch(`${this.backendUrl}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData)
        });

        if (!res.ok) throw new Error("❌ Gagal menyimpan order ke database");
        const savedOrder = await res.json();

        this.struk = {
          items: savedOrder.items,
          total: savedOrder.amount,
          tanggal: new Date().toLocaleString(),
          metode: savedOrder.metodePembayaran,
          noRekening: savedOrder.phone || null
        };

        // 🔵 Trigger global event untuk update laporan penjualan
        window.dispatchEvent(new CustomEvent("order-placed", { detail: savedOrder }));

        localStorage.removeItem("cart");
        this.cart = [];
      } catch (err) {
        console.error(err);
        alert("⚠ Terjadi kesalahan, pastikan backend NestJS berjalan di " + this.backendUrl);
      } finally { this.loading = false; }
    },

    printStruk() { window.print(); }
  }
};
</script>

<style scoped>
.table th,
.table td { vertical-align: middle; }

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

.struk {
  border: 1px dashed #999;
  padding: 10px;
  background: #fff;
}
</style>
