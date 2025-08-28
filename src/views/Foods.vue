<template>
  <div>
    <AppNavbar />
    <div class="container">
      <div class="row mt-4">
        <div class="col">
          <h2>Daftar <strong>Makanan & Minuman</strong></h2>
        </div>
      </div>

      <!-- Input Pencarian -->
      <div class="row mt-3">
        <div class="col">
          <div class="input-group mb-3">
            <input
              v-model="search"
              type="text"
              class="form-control"
              placeholder="Cari Makanan atau Minuman Kesukaan Anda .."
              aria-label="cari"
              aria-describedby="basic-addon1"
              @input="searchItems"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon1">
                <i class="fas fa-search"></i>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Daftar Produk -->
      <div class="row mb-3">
        <div
          class="col-md-4 mt-4"
          v-for="item in products"
          :key="item.id"
        >
          <CardProduct :product="item" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AppNavbar from "@/components/AppNavbar.vue";
import CardProduct from "@/components/CardProduct.vue";

export default {
  name: "HomeView",
  components: {
    AppNavbar,
    CardProduct,
  },
  data() {
    return {
      products: [],
      search: '',
      allItems: [
        // Menu Makanan
        { id: 1, kode: "K-01", nama: "Sate Ayam", harga: 16000, is_ready: true, gambar: "sate-ayam.jpg", type: "makanan" },
        { id: 2, kode: "K-02", nama: "Nasi Goreng Telur", harga: 14000, is_ready: true, gambar: "nasi-goreng-telor.jpg", type: "makanan" },
        { id: 3, kode: "K-03", nama: "Nasi Rames", harga: 12000, is_ready: true, gambar: "nasi-rames.jpg", type: "makanan" },
        { id: 4, kode: "K-04", nama: "Mie Ayam Bakso", harga: 14000, is_ready: true, gambar: "mie-ayam-bakso.jpg", type: "makanan" },
        { id: 5, kode: "K-05", nama: "Mie Goreng", harga: 13000, is_ready: true, gambar: "mie-goreng.jpg", type: "makanan" },
        { id: 6, kode: "K-06", nama: "Bakso", harga: 10000, is_ready: true, gambar: "bakso.jpg", type: "makanan" },

        // Menu Minuman
        { id: 101, kode: "M-01", nama: "Es Teh", harga: 5000, is_ready: true, gambar: "es-teh.jpg", type: "minuman", jumlah: 1, keterangan: "" },
        { id: 102, kode: "M-02", nama: "Es Jeruk", harga: 7000, is_ready: true, gambar: "es-jeruk.jpg", type: "minuman", jumlah: 1, keterangan: "" },
        { id: 103, kode: "M-03", nama: "Jus Alpukat", harga: 12000, is_ready: true, gambar: "jus-alpukat.jpg", type: "minuman", jumlah: 1, keterangan: "" },
        { id: 104, kode: "M-04", nama: "Kopi Hitam", harga: 8000, is_ready: true, gambar: "kopi-hitam.jpg", type: "minuman", jumlah: 1, keterangan: "" }
      ]
    };
  },
  methods: {
    setProducts(data) {
      this.products = data;
    },
    searchItems() {
      const keyword = this.search.trim().toLowerCase();
      const filtered = this.allItems.filter(item =>
        item.nama.toLowerCase().includes(keyword)
      );
      this.setProducts(filtered);
    }
  },
  mounted() {
    this.setProducts(this.allItems);
  }
};
</script>

<style>
</style>
