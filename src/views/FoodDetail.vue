<template>
  <div class="food-detail">
    <Navbar />
    <div class="container">
      <!-- Breadcrumb -->
      <div class="row mt-5">
        <div class="col">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item">
                <router-link to="/" class="text-dark">Home</router-link>
              </li>
              <li class="breadcrumb-item">
                <router-link
                  v-if="menuType === 'foods'"
                  to="/foods"
                  class="text-dark"
                >
                  Foods
                </router-link>
                <router-link
                  v-else
                  to="/drinks"
                  class="text-dark"
                >
                  Drinks
                </router-link>
              </li>
              <li class="breadcrumb-item active" aria-current="page">
                Order
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div v-if="product" class="row mt-3">
        <div class="col-md-6">
          <img
            :src="require(`@/assets/images/${product.gambar}`)"
            :alt="product.nama"
            width="500"
            class="shadow-lg rounded"
          />
        </div>
        <div class="col-md-6">
          <h2><strong>{{ product.nama }}</strong></h2>
          <hr />
          <h4>Harga : <strong>Rp. {{ product.harga }}</strong></h4>
          <form @submit.prevent="submitOrder">
            <div class="form-group">
              <label for="jumlah_pemesanan">Jumlah Pesan</label>
              <input
                v-model="order.jumlah"
                type="number"
                min="1"
                class="form-control"
              />
            </div>
            <div class="form-group mt-3">
              <label for="keterangan">Keterangan</label>
              <textarea
                v-model="order.keterangan"
                class="form-control"
                placeholder="Keterangan spt : Pedas, Nasi Setengah .."
              ></textarea>
            </div>
            <br />
            <button type="submit" class="btn btn-success me-2">
              <i class="fas fa-shopping-cart"></i> Pesan
            </button>
            <router-link to="/" class="btn btn-secondary">
              ⬅ Kembali ke Home
            </router-link>
          </form>
        </div>
      </div>
      <div v-else class="text-center my-5">
        <h4>Produk tidak ditemukan</h4>
        <router-link to="/" class="btn btn-secondary mt-3">
          ⬅ Kembali ke Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "@/components/AppNavbar.vue";

export default {
  name: "FoodDetail",
  components: {
    Navbar,
  },
  data() {
    return {
      menuType: "foods", // default
      product: null,
      order: {
        jumlah: 1,
        keterangan: "",
      },
      allFoods: [
        { id: 1, nama: "Sate Ayam", harga: 16000, gambar: "sate-ayam.jpg" },
        { id: 2, nama: "Nasi Goreng Telor", harga: 14000, gambar: "nasi-goreng-telor.jpg" },
        { id: 3, nama: "Nasi Rames", harga: 12000, gambar: "nasi-rames.jpg" },
        { id: 4, nama: "Mie Ayam Bakso", harga: 14000, gambar: "mie-ayam-bakso.jpg" },
        { id: 5, nama: "Mie Goreng", harga: 13000, gambar: "mie-goreng.jpg" },
        { id: 6, nama: "Bakso", harga: 10000, gambar: "bakso.jpg" },
      ],
      allDrinks: [
        { id: 1, nama: "Es Teh Manis", harga: 5000, gambar: "es-teh.jpg" },
        { id: 2, nama: "Es Jeruk", harga: 7000, gambar: "es-jeruk.jpg" },
        { id: 3, nama: "Kopi Hitam", harga: 8000, gambar: "kopi-hitam.jpg" },
        { id: 4, nama: "Cappuccino", harga: 12000, gambar: "cappuccino.jpg" },
        { id: 5, nama: "Es Susu", harga: 9000, gambar: "es-susu.jpg" },
      ],
    };
  },
  created() {
    this.loadProduct();
  },
  watch: {
    "$route.params.id"() {
      this.loadProduct();
    },
    "$route.params.type"() {
      this.loadProduct();
    },
  },
  methods: {
    loadProduct() {
      const id = parseInt(this.$route.params.id);
      this.menuType = this.$route.params.type || "foods";

      if (this.menuType === "drinks") {
        this.product = this.allDrinks.find((item) => item.id === id);
      } else {
        this.product = this.allFoods.find((item) => item.id === id);
      }
    },
    submitOrder() {
      alert(
        `Pesan: ${this.product.nama}\nJumlah: ${this.order.jumlah}\nKeterangan: ${this.order.keterangan}`
      );
    },
  },
};
</script>
