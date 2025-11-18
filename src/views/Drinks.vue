<template>
  <div class="container mt-4">
    <!-- Tombol kembali -->
    <div class="mb-3">
      <button class="btn btn-outline-secondary" @click="goBack">
        <i class="bi bi-arrow-left"></i> Kembali
      </button>
    </div>

    <!-- Judul -->
    <h2>Daftar <strong>Minuman</strong></h2>
  
    <!-- Input Pencarian -->
    <div class="row mt-3">
      <div class="col">
        <div class="input-group mb-3">
          <input
            v-model="search"
            type="text"
            class="form-control"
            placeholder="Cari Minuman Kesukaan Anda .."
            aria-label="cari"
            aria-describedby="basic-addon1"
            @input="searchDrinks"
          />
          <div class="input-group-append">
            <span class="input-group-text" id="basic-addon1">
              <i class="fas fa-search"></i>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Daftar Minuman -->
    <div class="row">
      <div 
        class="col-md-3 mb-3" 
        v-for="drink in drinks" 
        :key="drink.id"
      >
        <div class="card h-100 shadow-sm">
          <!-- Gambar -->
          <img 
            :src="require(`@/assets/images/${drink.gambar}`)" 
            class="card-img-top" 
            :alt="drink.nama"
          >

          <div class="card-body">
            <!-- Nama + Harga -->
            <h5 class="card-title">{{ drink.nama }}</h5>
            <p class="card-text">
              <strong>Harga :</strong> 
              <span class="text-success">Rp {{ drink.harga.toLocaleString() }}</span>
            </p>

            <!-- Input jumlah -->
            <div class="mb-2">
              <label class="form-label">Jumlah Pesan</label>
              <input 
                type="number" 
                v-model.number="drink.jumlah" 
                class="form-control" 
                min="1"
              >
            </div>

            <!-- Input keterangan -->
            <div class="mb-3">
              <label class="form-label">Keterangan</label>
              <textarea 
                v-model="drink.keterangan" 
                class="form-control" 
                rows="2"
                placeholder="Contoh: Es batu sedikit, tanpa gula ..."
              ></textarea>
            </div>

            <!-- Tombol Pesan -->
            <button 
              class="btn btn-success w-100" 
              @click="addToCart(drink)"
            >
              <i class="bi bi-cart-plus"></i> Pesan
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "DrinksView",
  data() {
    return {
      search: "",
      drinks: [],
      allDrinks: [
        { id: 101, kode: "M-01", nama: "Es Teh", harga: 5000, gambar: "es-teh.jpg", jumlah: 1, keterangan: "" },
        { id: 102, kode: "M-02", nama: "Es Jeruk", harga: 7000, gambar: "es-jeruk.jpg", jumlah: 1, keterangan: "" },
        { id: 103, kode: "M-03", nama: "Jus Alpukat", harga: 12000, gambar: "jus-alpukat.jpg", jumlah: 1, keterangan: "" },
        { id: 104, kode: "M-04", nama: "Kopi Hitam", harga: 8000, gambar: "kopi-hitam.jpg", jumlah: 1, keterangan: "" }
      ]
    };
  },
  methods: {
    goBack() {
      this.$router.back();
    },
    addToCart(drink) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let existing = cart.find(item => item.id === drink.id);

      if (existing) {
        existing.jumlah += drink.jumlah;
        existing.keterangan = drink.keterangan || "";
      } else {
        cart.push({ ...drink });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("storage")); 
      alert(`${drink.nama} ditambahkan ke keranjang 🛒`);
      
      // reset jumlah & keterangannan
      drink.jumlah = 1;
      drink.keterangan = "";
    },
    setDrinks(data) {
      this.drinks = data;
    },
    searchDrinks() {
      const keyword = this.search.trim().toLowerCase();
      const filtered = this.allDrinks.filter(drink =>
        drink.nama.toLowerCase().includes(keyword)
      );
      this.setDrinks(filtered);
    }
  },
  mounted() {
    this.setDrinks(this.allDrinks);
  }
};
</script>

<style scoped>
.card-title {
  font-size: 1.1rem;
  font-weight: bold;
}
.card-text {
  margin-bottom: 0.5rem;
}
</style>
