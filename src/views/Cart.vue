<template>
  <div class="container mt-5">
    <h3>🛒 Keranjang Belanja</h3>

    <!-- Keranjang Kosong -->
    <div v-if="cart.length === 0" class="alert alert-warning">
      Keranjang masih kosong.
    </div>

    <!-- Tabel Keranjang -->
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

    <!-- Total -->
    <h5 v-if="cart.length > 0" class="text-end mb-3">
      Total Semua: {{ formatRupiah(totalHarga) }}
    </h5>

    <!-- Pilih Metode Pembayaran -->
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

      <!-- Input No Rek / HP -->
      <div v-if="metodePembayaran !== 'COD' && metodePembayaran !== 'QRIS'" class="mt-2">
        <input v-model="nomorRekening" type="text" class="form-control" placeholder="Masukkan no HP / rekening"/>
      </div>

      <!-- QRIS -->
      <div v-if="metodePembayaran === 'QRIS'" class="mt-3 text-center">
        <p>Scan QR ini untuk membayar:</p>
        <img :src="qrisUrl" alt="QRIS" class="img-fluid" style="max-width: 250px;"/>
      </div>

      <!-- Tombol Beli -->
      <button class="btn btn-primary mt-3"
              @click="beliSekarang"
              :disabled="!metodePembayaran || (metodePembayaran !== 'COD' && metodePembayaran !== 'QRIS' && !nomorRekening)">
        ✅ Beli Sekarang
      </button>
    </div>

    <!-- Struk -->
    <div v-if="struk" class="mt-4 p-4 border rounded" style="background: #f8f9fa; font-family: monospace;">
      <h5 class="text-center">🧾 STRUK PEMBELIAN</h5>
      <p>Tanggal: {{ struk.waktu }}</p>
      <p>Metode: {{ struk.metode }}</p>
      <p v-if="struk.noRekening">No: {{ struk.noRekening }}</p>
      <hr/>
      <div v-for="(item, i) in struk.items" :key="i">
        {{ item.nama }} x{{ item.jumlah }} = {{ formatRupiah(item.harga * item.jumlah) }}
      </div>
      <hr/>
      <h6>Total Bayar: {{ formatRupiah(struk.total) }}</h6>
      <div class="text-end mt-3">
        <button class="btn btn-secondary me-2" @click="printStruk">🖨 Cetak Struk</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CartPage",
  data() {
    return {
      cart: JSON.parse(localStorage.getItem('cart')) || [],
      metodePembayaran: '',
      nomorRekening: '',
      struk: null,
      // Ganti sesuai path QRIS Anda
      qrisUrl: require('@/assets/images/qris.png'),
      // IP backend lokal agar bisa diakses HP/Laptop lain
      backendUrl: 'http://192.168.1.100:3000' // Ganti sesuai IP server/backend
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((total, item) => total + item.harga * item.jumlah, 0);
    }
  },
  methods: {
    formatRupiah(x) {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(x);
    },

    async beliSekarang() {
      if (!this.metodePembayaran) return alert("Pilih metode pembayaran!");
      if (this.metodePembayaran !== 'COD' && this.metodePembayaran !== 'QRIS' && !this.nomorRekening)
        return alert("Masukkan nomor HP / rekening!");

      const orderData = {
        customerName: "uday",
        amount: this.totalHarga,
        email: "boim@example.com",
        phone: this.nomorRekening,
        metodePembayaran: this.metodePembayaran,
        items: this.cart
      };

      try {
        // Simpan order ke backend
        const res = await fetch(`${this.backendUrl}/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        });

        if (!res.ok) throw new Error("Gagal membuat order");
        await res.json();

        // Tampilkan struk
        this.struk = {
          items: this.cart,
          total: this.totalHarga,
          waktu: new Date().toLocaleString(),
          metode: this.metodePembayaran,
          noRekening: this.metodePembayaran === 'COD' ? null : this.nomorRekening
        };

        // Kosongkan keranjang
        localStorage.removeItem('cart');
        this.cart = [];
      } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan, backend mungkin tidak berjalan");
      }
    },

    printStruk() {
      window.print();
    }
  }
}
</script>

<style scoped>
.table th, .table td {
  vertical-align: middle;
}
</style>
