<template>
  <div class="container mt-5">
    <h3>Keranjang Belanja</h3>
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
    <div class="text-end">
      <h5>Total Semua: Rp {{ totalHarga }}</h5>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      cart: [],
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((total, item) => total + (item.harga * item.jumlah), 0);
    },
  },
  created() {
    this.cart = JSON.parse(localStorage.getItem('cart')) || [];
  },
};
</script>
