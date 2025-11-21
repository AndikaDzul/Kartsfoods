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

      <!-- Detail Produk -->
      <div v-if="product" class="row mt-3 align-items-center">
        <!-- Gambar Produk -->
        <div class="col-md-6 text-center">
          <img
            :src="require(`@/assets/images/${product.gambar}`)"
            :alt="product.nama"
            class="img-fluid rounded shadow-lg border"
            style="max-width: 450px; object-fit: cover;"
          />
        </div>

        <!-- Info Produk -->
        <div class="col-md-6 mt-4 mt-md-0">
          <h2><strong>{{ product.nama }}</strong></h2>
          <hr />
          <h4>Harga : <strong>Rp. {{ product.harga }}</strong></h4>

          <form @submit.prevent="submitOrder">
            <!-- Jumlah Pesanan -->
            <div class="form-group">
              <label for="jumlah_pemesanan">Jumlah Pesanan</label>
              <input
                v-model="order.jumlah"
                type="number"
                min="1"
                class="form-control"
              />
            </div>

            <!-- Denah Meja -->
            <div class="form-group mt-3">
              <label>Pilih Nomor Meja</label>
              <div class="denah-meja mt-2">
                <div 
                  v-for="meja in totalMeja" 
                  :key="meja.id" 
                  class="meja"
                  :class="{
                    'selected': order.noMeja === meja.id,
                    'occupied': meja.terisi
                  }"
                  @click="selectMeja(meja)"
                >
                  {{ meja.id }}
                </div>
              </div>
            </div>

            <!-- Keterangan -->
            <div class="form-group mt-3">
              <label for="keterangan">Keterangan</label>
              <textarea
                v-model="order.keterangan"
                class="form-control"
                placeholder="Keterangan, misal: Pedas, Nasi Setengah .."
              ></textarea>
            </div>

            <!-- Tombol Pesan -->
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

      <!-- Produk Tidak Ditemukan -->
      <div v-else class="text-center my-5">
        <h4>Produk tidak ditemukan</h4>
        <router-link to="/" class="btn btn-secondary mt-3">
          ⬅ Kembali ke Home
        </router-link>
      </div>

      <!-- Toast Notifikasi -->
      <div 
        v-if="showToast" 
        class="toast-notif"
        :class="{ show: showToast }"
      >
        ⚠️ Pilih nomor meja terlebih dahulu!
      </div>

    </div>
  </div>
</template>

<script>
import Navbar from "@/components/AppNavbar.vue";

export default {
  name: "FoodDetail",
  components: { Navbar },
  data() {
    return {
      menuType: "foods",
      product: null,
      order: { jumlah: 1, keterangan: "", noMeja: null },
      totalMeja: [], // array objek meja {id, terisi}
      showToast: false,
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
    this.generateMeja();
  },
  watch: {
    "$route.params.id"() { this.loadProduct(); },
    "$route.params.type"() { this.loadProduct(); },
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
    generateMeja() {
      this.totalMeja = Array.from({ length: 20 }, (_, i) => ({
        id: i + 1,
        terisi: Math.random() < 0.2,
      }));
    },
    selectMeja(meja) {
      if (meja.terisi) return;
      this.order.noMeja = meja.id;
    },
    submitOrder() {
      if (!this.order.noMeja) {
        this.showToastMessage();
        return;
      }

      alert(
        `Pesan: ${this.product.nama}\nJumlah: ${this.order.jumlah}\nNomor Meja: ${this.order.noMeja}\nKeterangan: ${this.order.keterangan}`
      );

      // Reset order
      this.order.jumlah = 1;
      this.order.keterangan = "";
      this.order.noMeja = null;
    },
    showToastMessage() {
      this.showToast = true;
      setTimeout(() => {
        this.showToast = false;
      }, 3000);
    },
  },
};
</script>

<style scoped>
.food-detail img {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.food-detail img:hover {
  transform: scale(1.03);
  box-shadow: 0 0 20px rgba(0,0,0,0.25);
}

/* Denah Meja */
.denah-meja {
  display: grid;
  grid-template-columns: repeat(5, 60px);
  gap: 15px;
}
.meja {
  width: 60px;
  height: 60px;
  background: #f0f0f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.meja:hover {
  transform: scale(1.1);
}
.meja.selected {
  background-color: #28a745;
  color: #fff;
}
.meja.occupied {
  background-color: #dc3545;
  color: #fff;
  cursor: not-allowed;
  opacity: 0.7;
}

/* Toast Notifikasi */
.toast-notif {
  position: fixed;
  top: 20px;
  right: 20px;
  background-color: #ffc107;
  color: #212529;
  padding: 15px 20px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  font-weight: bold;
  opacity: 0;
  transform: translateY(-20px);
  transition: all 0.3s ease;
  z-index: 9999;
}
.toast-notif.show {
  opacity: 1;
  transform: translateY(0);
}
</style>
