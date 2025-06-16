<template>
  <div class="container mt-5">
    <h3>Keranjang Belanja</h3>

    <!-- Tabel Produk -->
    <table class="table table-bordered">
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
          <td>Rp {{ item.harga }}</td>
          <td>Rp {{ item.harga * item.jumlah }}</td>
        </tr>
      </tbody>
    </table>

    <!-- Total dan tombol beli -->
    <div class="text-end mb-3">
      <h5>Total Semua: Rp {{ totalHarga }}</h5>
    </div>

    <div class="text-end">
      <button class="btn btn-primary me-2" @click="beliSekarang" :disabled="cart.length === 0">
        🛒 Beli Sekarang
      </button>
    </div>

    <!-- Alert sukses -->
    <div v-if="pesanBerhasil" class="alert alert-success mt-3">
      ✅ Pesanan berhasil dibeli!
    </div>

    <!-- STRUK -->
    <div v-if="struk" id="struk" class="mt-4 p-4 border" style="background: #f8f9fa; font-family: monospace;">
      <h5 class="text-center">STRUK PEMBELIAN</h5>
      <p>Tanggal: {{ struk.waktu }}</p>
      <hr />
      <div v-for="(item, index) in struk.items" :key="index">
        <p>
          {{ item.nama }} x{{ item.jumlah }} @Rp{{ item.harga }} <br />
          Total: Rp{{ item.harga * item.jumlah }}
        </p>
      </div>
      <hr />
      <h6>Total Bayar: Rp {{ struk.total }}</h6>
      <p class="text-center mt-3">-- Terima Kasih --</p>

      <div class="text-end">
        <button class="btn btn-secondary mt-3 me-2" @click="printStruk">
          🖨 Cetak Struk
        </button>
        <button class="btn btn-outline-secondary mt-3" @click="kembali">
          ⬅ Kembali
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CartPage",
  data() {
    return {
      cart: [],
      pesanBerhasil: false,
      struk: null,
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((total, item) => total + item.harga * item.jumlah, 0);
    },
  },
  created() {
    this.cart = JSON.parse(localStorage.getItem("cart")) || [];
  },
  methods: {
    beliSekarang() {
      if (this.cart.length === 0) {
        alert("Keranjang masih kosong.");
        return;
      }

      const pembelian = {
        items: this.cart,
        total: this.totalHarga,
        waktu: new Date().toLocaleString(),
      };

      localStorage.setItem("lastPurchase", JSON.stringify(pembelian));
      localStorage.removeItem("cart");

      this.struk = pembelian;
      this.cart = [];
      this.pesanBerhasil = true;
    },

    printStruk() {
      const printContent = document.getElementById("struk").innerHTML;
      const originalContent = document.body.innerHTML;

      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
      window.location.reload(); // reload agar kembali normal
    },

    kembali() {
      this.$router.go(-1); // kembali ke halaman sebelumnya
      // Atau jika mau ke halaman khusus:
      // this.$router.push('/menu');
    },
  },
};
</script>
