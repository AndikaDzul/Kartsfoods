<template>
  <div class="container mt-5 cart-page">
    <!-- Judul & Keranjang -->
    <h3 class="mb-4 text-center">🛒 Keranjang Belanja</h3>

    <div v-if="cart.length === 0" class="alert alert-warning text-center shadow-sm">
      Keranjang masih kosong. 🍽️
    </div>

    <div class="mb-3 text-start">
      <button class="btn btn-outline-dark" @click="$router.back()">⬅️ Kembali</button>
    </div>

    <div v-if="cart.length > 0" class="table-responsive">
      <table class="table table-striped table-hover shadow-sm align-middle text-center">
        <thead class="table-dark">
          <tr>
            <th>Produk</th>
            <th>Jumlah</th>
            <th>Harga</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cart" :key="item.id">
            <td class="text-start">
              <strong>{{ item.nama }}</strong><br />
              <small class="text-muted">📝 {{ item.keterangan || "-" }}</small>
            </td>
            <td><span class="badge bg-primary px-3">{{ item.jumlah }}</span></td>
            <td>{{ formatRupiah(item.harga) }}</td>
            <td>{{ formatRupiah(item.harga * item.jumlah) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="cart.length > 0" class="text-end fs-5 fw-bold mt-3 mb-4">
      💰 Total Semua: <span class="text-success">{{ formatRupiah(totalHarga) }}</span>
    </div>

    <div v-if="cart.length > 0" class="card shadow-sm p-3 mb-3">
      <h5 class="mb-3">💳 Metode Pembayaran</h5>
      <select v-model="metodePembayaran" class="form-select mb-3">
        <option disabled value="">-- Pilih Metode --</option>
        <option>DANA</option>
        <option>OVO</option>
        <option>GoPay</option>
        <option>Transfer Bank</option>
        <option>COD</option>
        <option>QRIS</option>
      </select>

      <div
        v-if="metodePembayaran !== 'COD' && metodePembayaran !== 'QRIS' && metodePembayaran"
        class="mb-3"
      >
        <input
          v-model="nomorRekening"
          type="text"
          class="form-control"
          placeholder="Masukkan no HP / rekening"
        />
      </div>

      <button
        class="btn btn-success w-100 mt-2"
        @click="beliSekarang"
        :disabled="!metodePembayaran"
      >
        ✅ Beli Sekarang
      </button>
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
      nomorRekening: "",
      backendUrl: "https://backend-kulineran-complited.vercel.app", // <-- backend Vercel
      user: JSON.parse(localStorage.getItem("user")) || { name: "Guest" },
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

    async beliSekarang() {
      if (!this.metodePembayaran) return alert("Pilih metode pembayaran!");

      // Tambahkan timestamp untuk tiap item agar unik
      const itemsWithKeterangan = this.cart.map((item, idx) => ({
        ...item,
        id: item.id || idx,
        keterangan: item.keterangan || "",
      }));

      const orderData = {
        customerName: this.user.name || "Guest",
        amount: this.totalHarga,
        metodePembayaran: this.metodePembayaran,
        phone: this.nomorRekening || null,
        items: itemsWithKeterangan,
        createdAt: new Date(),
      };

      try {
        // Kirim ke backend
        const res = await fetch(`${this.backendUrl}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        });

        if (!res.ok) throw new Error("Backend error");

        const savedOrder = await res.json();

        // Kirim event ke dashboard kasir
        window.dispatchEvent(new CustomEvent("order-placed", { detail: savedOrder }));

        // Bersihkan cart
        localStorage.removeItem("cart");
        this.cart = [];
        this.metodePembayaran = "";
        this.nomorRekening = "";
        alert("Pesanan berhasil dikirim ke kasir!");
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
.badge {
  font-size: 1rem;
}
</style>
