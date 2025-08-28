<template>
  <div class="container mt-5">
    <h3>💰 Laporan Penjualan</h3>

    <button class="btn btn-secondary mb-3" @click="$router.push('/home')">
      ⬅️ Kembali ke Home
    </button>

    <!-- Loading -->
    <div v-if="loading" class="text-center mt-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Laporan -->
    <div v-else>
      <div v-if="salesReport.length === 0" class="alert alert-warning">
        Belum ada transaksi.
      </div>

      <!-- Daftar Order -->
      <div v-for="(order, index) in salesReport" :key="index" class="card mb-3">
        <div class="card-header d-flex justify-content-between align-items-center">
          <div>
            <strong>{{ order.customerName }}</strong> - {{ order.metodePembayaran }}
          </div>
          <div>
            {{ order.tanggal }}
          </div>
        </div>
        <div class="card-body p-2">
          <div v-for="item in order.items" :key="item.id" class="d-flex justify-content-between">
            <span>{{ item.nama }} x{{ item.jumlah }}</span>
            <span>{{ formatRupiah(item.harga * item.jumlah) }}</span>
          </div>
          <hr>
          <div class="d-flex justify-content-between fw-bold">
            <span>Total Bayar</span>
            <span>{{ formatRupiah(order.amount) }}</span>
          </div>
        </div>
      </div>

      <!-- Total Semua Penjualan -->
      <div v-if="salesReport.length > 0" class="alert alert-success mt-3 p-3 fw-bold">
        Total Semua Penjualan: {{ formatRupiah(totalPenjualan) }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SalesReport",
  data() {
    return {
      salesReport: [],
      backendUrl: "http://192.168.1.5:3000",
      loading: false,
    };
  },
  computed: {
    // Hitung total semua penjualan, pastikan order.amount berupa number
    totalPenjualan() {
      return this.salesReport.reduce((total, order) => {
        const amount = Number(order.amount) || 0;
        return total + amount;
      }, 0);
    }
  },
  created() {
    this.fetchSalesReport();
  },
  methods: {
    async fetchSalesReport() {
      this.loading = true;
      try {
        const res = await fetch(`${this.backendUrl}/orders`);
        if (!res.ok) throw new Error("Gagal mengambil laporan penjualan");
        const data = await res.json();

        // Pastikan setiap order memiliki amount sebagai number
        this.salesReport = data.reverse().map(order => ({
          ...order,
          amount: Number(order.amount) || 0, // pastikan angka
          tanggal: new Date(order.createdAt || Date.now()).toLocaleString()
        }));
      } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan saat mengambil data laporan.");
      } finally {
        this.loading = false;
      }
    },
    formatRupiah(x) {
      return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(x);
    }
  }
};
</script>

<style scoped>
.card-header {
  background-color: #f8f9fa;
}
</style>
