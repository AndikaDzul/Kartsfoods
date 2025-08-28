<template>
  <div class="container mt-4" v-if="drink">
    <div class="card">
      <img :src="'/images/' + drink.gambar" class="card-img-top" :alt="drink.nama" />
      <div class="card-body">
        <h3>{{ drink.nama }}</h3>
        <p class="text-muted">Harga: Rp {{ drink.harga.toLocaleString() }}</p>
        <button class="btn btn-success" @click="addToCart(drink)">Tambah ke Keranjang</button>
      </div>
    </div>
  </div>
</template>

<script>
import drinksData from "../data/drinks.json";

export default {
  name: "DrinkDetail",
  data() {
    return {
      drink: null,
    };
  },
  created() {
    const id = this.$route.params.id;
    this.drink = drinksData.find((d) => d.id == id);
  },
  methods: {
    addToCart(drink) {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let existing = cart.find((item) => item.id === drink.id);

      if (existing) {
        existing.jumlah += 1;
      } else {
        cart.push({ ...drink, jumlah: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${drink.nama} ditambahkan ke keranjang`);
    },
  },
};
</script>
