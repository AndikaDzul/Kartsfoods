<template>
  <div class="sales-container mt-4">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h3 class="fw-bold text-primary">💰 Laporan Penjualan</h3>

      <button class="btn btn-outline-secondary" @click="$router.push('/cashier')">
        ⬅️ Kembali ke Dashboard
      </button>
    </div>

    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <div v-else>
      <div v-if="salesReport.length === 0" class="alert alert-warning shadow-sm">
        Belum ada transaksi.
      </div>

      <div v-else class="row mb-4">
        <div class="col-md-4">
          <div class="card total-card shadow-sm border-0 text-center">
            <div class="card-body">
              <h6 class="text-muted mb-2">Total Semua Penjualan</h6>
              <h3 class="fw-bold text-success">
                {{ formatRupiah(totalPenjualan) }}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <div class="card shadow-sm border-0 mb-4">
        <div class="card-body">
          <h5 class="fw-bold mb-3">📊 Grafik Penjualan (Per Hari)</h5>
          <div class="chart-container">
            <canvas id="salesChart"></canvas>
          </div>
        </div>
      </div>

      <div>
        <h5 class="fw-bold mb-3">🧾 Detail Transaksi</h5>

        <div
          v-for="order in salesReport"
          :key="order._id"
          class="card mb-3 border-0 shadow-sm"
        >
          <div
            class="card-header bg-light d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{{ order.customerName }}</strong> - {{ order.metodePembayaran }}
            </div>

            <div class="d-flex align-items-center gap-2">
              <small class="text-muted">{{ order.tanggal }}</small>
              <button
                class="btn btn-sm btn-outline-danger"
                @click="deleteOrder(order._id)"
              >
                🗑 Hapus
              </button>
            </div>
          </div>

          <div class="card-body p-2">
            <div
              v-for="item in order.items"
              :key="item.id"
              class="d-flex justify-content-between text-muted small"
            >
              <span>{{ item.nama }} x{{ item.jumlah }}</span>
              <span>{{ formatRupiah(item.harga * item.jumlah) }}</span>
            </div>

            <hr class="my-2" />

            <div class="d-flex justify-content-between fw-bold text-dark">
              <span>Total</span>
              <span>{{ formatRupiah(order.amount) }}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

export default {
  name: "SalesReport",

  data() {
    return {
      salesReport: [],
      backendUrl: "http://192.168.100.33:3000",
      loading: false,
      chartInstance: null,
    };
  },

  computed: {
    totalPenjualan() {
      return this.salesReport.reduce(
        (total, order) => total + (Number(order.amount) || 0),
        0
      );
    },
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

        const formatTanggal = (tanggal) =>
          new Date(tanggal).toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          });

        this.salesReport = data.reverse().map((order) => ({
          ...order,
          amount: Number(order.amount) || 0,
          tanggal: formatTanggal(order.createdAt || Date.now()),
        }));

        this.$nextTick(() => this.renderChart());
      } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan saat mengambil data laporan.");
      } finally {
        this.loading = false;
      }
    },

    async deleteOrder(id) {
      if (!confirm("Yakin ingin menghapus transaksi ini?")) return;

      try {
        const res = await fetch(`${this.backendUrl}/orders/${id}`, {
          method: "DELETE",
        });

        if (!res.ok) throw new Error("Gagal menghapus data");

        this.salesReport = this.salesReport.filter((o) => o._id !== id);

        this.$nextTick(() => this.renderChart());
        alert("✅ Laporan berhasil dihapus!");
      } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan saat menghapus laporan.");
      }
    },

    formatRupiah(x) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(x);
    },

    renderChart() {
      if (this.chartInstance) this.chartInstance.destroy();

      const canvas = document.getElementById("salesChart");
      if (!canvas) return;

      const ctx = canvas.getContext("2d");

      const grouped = {};
      this.salesReport.forEach((order) => {
        const date = new Date(order.createdAt).toLocaleDateString("id-ID");
        grouped[date] = (grouped[date] || 0) + order.amount;
      });

      const labels = Object.keys(grouped);
      const values = Object.values(grouped);

      this.chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              type: "line",
              label: "Total Penjualan (Line)",
              data: values,
              borderColor: "#0d6efd",
              borderWidth: 3,
              backgroundColor: "rgba(13,110,253,0.1)",
              tension: 0.4,
              pointRadius: 5,
            },
            {
              type: "bar",
              label: "Total Penjualan (Bar)",
              data: values,
              backgroundColor: "rgba(25,135,84,0.4)",
              borderColor: "rgba(25,135,84,1)",
              borderWidth: 1,
            },
          ],
        },

        options: {
          responsive: true,
          plugins: {
            legend: { labels: { color: "#333" } },
            title: {
              display: true,
              text: "Grafik Total Penjualan per Hari",
              color: "#111",
              font: { size: 16, weight: "bold" },
            },
          },
          scales: {
            x: {
              ticks: { color: "#555" },
              grid: { color: "rgba(0,0,0,0.05)" },
            },
            y: {
              beginAtZero: true,
              ticks: {
                color: "#555",
                callback: (v) =>
                  new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                  }).format(v),
              },
              grid: { color: "rgba(0,0,0,0.05)" },
            },
          },
        },
      });
    },
  },
};
</script>

<style scoped>
.sales-container {
  max-width: 960px;
  margin: auto;
}

.chart-container {
  height: 380px;
}

.total-card {
  border-left: 6px solid #198754;
  background: linear-gradient(135deg, #e8f5e9, #ffffff);
}
</style>
