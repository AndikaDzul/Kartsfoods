<template>
  <div>
    <AppNavbar />
    <div class="container">
      <div class="row mt-4">
        <div class="col">
          <h2>Daftar <strong>Makanan</strong></h2>
        </div>
      </div>

      <div class="row mt-3">
        <div class="col">
          <div class="input-group mb-3">
            <input
              v-model="search"
              type="text"
              class="form-control"
              placeholder="Cari Makanan Kesukaan Anda .."
              aria-label="cari"
              aria-describedby="basic-addon1"
              @input="searchFoods"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon1">
                <i class="fas fa-search"></i>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="row mb-3">
        <div class="row mb-4">
          <div
            class="col-md-4 mt-4"
            v-for="product in products"
            :key="product.id"
          >
            <CardProduct :product="product" />
          </div>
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
      allProducts: [
        {
          id: 1,
          kode: "K-01",
          nama: "Sate Ayam",
          harga: 16000,
          is_ready: true,
          gambar: "sate-ayam.jpg"
        },
        {
          id: 2,
          kode: "K-02",
          nama: "Nasi Goreng Telur",
          harga: 14000,
          is_ready: true,
          gambar: "nasi-goreng-telor.jpg"
        },
        {
          id: 3,
          kode: "K-03",
          nama: "Nasi Rames",
          harga: 12000,
          is_ready: true,
          gambar: "nasi-rames.jpg"
        },
        {
          id: 4,
          kode: "K-04",
          nama: "Mie Ayam Bakso",
          harga: 14000,
          is_ready: true,
          gambar: "mie-ayam-bakso.jpg"
        },
        {
          id: 5,
          kode: "K-05",
          nama: "Mie Goreng",
          harga: 13000,
          is_ready: true,
          gambar: "mie-goreng.jpg"
        },
        {
          id: 6,
          kode: "K-06",
          nama: "Bakso",
          harga: 10000,
          is_ready: true,
          gambar: "bakso.jpg"
        }
      ]
    };
  },
  methods: {
    setProducts(data) {
      this.products = data;
    },
    searchFoods() {
      const keyword = this.search.trim().toLowerCase();
      const filtered = this.allProducts.filter(product =>
        product.nama.toLowerCase().includes(keyword)
      );
      this.setProducts(filtered);
    }
  },
  mounted() {
    this.setProducts(this.allProducts);
  },
};
</script>

<style>
</style>
