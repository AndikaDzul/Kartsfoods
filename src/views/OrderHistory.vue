<template>
  <div class="container mt-4">

    <!-- Judul -->
    <h3 class="mb-3 text-center fw-bold">📝 Riwayat Pesanan</h3>

    <!-- 🔙 Tombol Kembali -->
    <div class="mb-3 text-start">
      <button class="btn btn-outline-dark" @click="$router.back()">⬅️ Kembali</button>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Jika tidak ada pesanan -->
    <div v-if="orders.length === 0 && !loading" class="alert alert-warning text-center shadow-sm">
      Belum ada pesanan. 😔
    </div>

    <!-- 📱 Tampilan Mobile (Card View) -->
    <div class="d-block d-md-none">
      <div
        class="order-card shadow-sm mb-3 p-3 rounded"
        v-for="(order, index) in orders"
        :key="index"
      >
        <div class="d-flex justify-content-between mb-2">
          <strong>No Meja:</strong>
          <span>{{ order.noMeja }}</span>
        </div>

        <div>
          <strong>Produk:</strong>
          <ul class="mb-1">
            <li v-for="item in order.items" :key="item.id">
              {{ item.nama }} (x{{ item.jumlah }})
            </li>
          </ul>
        </div>

        <div><strong>Keterangan:</strong>
          <ul>
            <li v-for="item in order.items" :key="item.id">
              {{ item.keterangan || "-" }}
            </li>
          </ul>
        </div>

        <div class="mt-2">
          <strong>Total:</strong>
          <span class="text-success">{{ formatRupiah(order.amount) }}</span>
        </div>

        <div><strong>Metode:</strong> {{ order.metodePembayaran }}</div>

        <div class="mt-2">
          <span
            class="badge px-3 py-2"
            :class="{
              'bg-success': order.status === 'selesai',
              'bg-warning': order.status === 'diproses',
              'bg-secondary': !order.status
            }"
          >
            {{ order.status || 'Diproses' }}
          </span>
        </div>
      </div>
    </div>

    <!-- 💻 Tampilan Desktop -->
    <div class="table-responsive d-none d-md-block">
      <table class="table table-striped table-hover shadow-sm align-middle text-center">
        <thead class="table-dark">
          <tr>
            <th>No Meja</th>
            <th>Produk</th>
            <th>Jumlah</th>
            <th>Keterangan</th>
            <th>Harga</th>
            <th>Total</th>
            <th>Metode</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(order, index) in orders" :key="index">
            <td>{{ order.noMeja }}</td>

            <td class="text-start">
              <ul class="list-unstyled mb-0">
                <li v-for="item in order.items" :key="item.id">{{ item.nama }}</li>
              </ul>
            </td>

            <td>
              <ul class="list-unstyled mb-0">
                <li v-for="item in order.items" :key="item.id">{{ item.jumlah }}</li>
              </ul>
            </td>

            <td>
              <ul class="list-unstyled mb-0">
                <li v-for="item in order.items" :key="item.id">{{ item.keterangan || "-" }}</li>
              </ul>
            </td>

            <td>
              <ul class="list-unstyled mb-0">
                <li v-for="item in order.items" :key="item.id">{{ formatRupiah(item.harga) }}</li>
              </ul>
            </td>

            <td>{{ formatRupiah(order.amount) }}</td>

            <td>{{ order.metodePembayaran }}</td>

            <td>
              <span
                class="badge"
                :class="{
                  'bg-success': order.status === 'selesai',
                  'bg-warning': order.status === 'diproses',
                  'bg-secondary': !order.status
                }"
              >
                {{ order.status || 'Diproses' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
export default {
  name: "OrderHistory",
  data() {
    return {
      orders: [],
      loading: false,
      backendUrl: "https://backend-kulineran-complited.vercel.app",
      user: JSON.parse(localStorage.getItem("user")) || { name: "Guest" },
    };
  },
  created() {
    this.fetchOrders();
  },
  methods: {
    formatRupiah(x) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
      }).format(x);
    },

    // 🔥 Fetch data riwayat pesanan
    async fetchOrders() {
      this.loading = true;
      try {
        const res = await fetch(
          `${this.backendUrl}/orders?customerName=${this.user.name || 'Guest'}`
        );

        if (!res.ok) throw new Error("Gagal mengambil data pesanan");

        const data = await res.json();

        this.orders = data.map(order => ({
          ...order,
          noMeja: order.items[0]?.noMeja || "-"
        }));

      } catch (err) {
        console.error(err);
        const localOrders = JSON.parse(localStorage.getItem("orders")) || [];
        this.orders = localOrders.filter(
          o => o.customerName === (this.user.name || 'Guest')
        );
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style scoped>

/* 💠 Mobile Card Style */
.order-card {
  background: #ffffff;
  border-left: 5px solid #007bff;
}

/* Table desktop */
.table-responsive {
  overflow-x: auto;
}

.badge {
  font-size: 0.85rem;
}

/* Improve readability pada HP */
@media (max-width: 576px) {
  h3 {
    font-size: 1.4rem;
  }

  .order-card {
    font-size: 0.95rem;
  }

  .container {
    padding-left: 10px;
    padding-right: 10px;
  }
}
</style>
