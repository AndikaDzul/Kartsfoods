<template>
  <div class="card mb-5">
    <img
      :src="require(`@/assets/images/${product.gambar}`)"
      class="card-img-top"
      :alt="product.nama"
    />
    <div class="card-body">
      <h5 class="card-title">{{ product.nama }}</h5>
      <p class="card-text">
        <strong>Harga :</strong> <span class="text-success">Rp {{ product.harga }}</span>
      </p>

      <div class="mb-2">
        <label for="jumlah">Jumlah Pesan</label>
        <select v-model="jumlah" class="form-control" id="jumlah">
          <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
        </select>
      </div>

      <div class="mb-2">
        <label for="ket">Masukan Keterangan & Nama Pengguna</label>
        <textarea
          v-model="keterangan"
          class="form-control"
          id="ket"
          placeholder="Keterangan spt : Pedes, Nasi Setengah .."
        ></textarea>
      </div>

      <div class="mb-3">
        <label for="meja">Pilih Nomor Meja</label>
        <select v-model="noMeja" class="form-control" id="meja">
          <option disabled value="">-- Pilih Meja --</option>
          <option v-for="n in totalMeja" :key="n" :value="n">Meja {{ n }}</option>
        </select>
      </div>

      <button class="btn btn-success w-100" @click="tambahKeKeranjang">
        🛒 Pesan
      </button>
    </div>

    <!-- Tampilkan isi keranjang -->
    <div v-if="cart.length" class="p-3 border-top mt-3">
      <h5>🛍 Isi Keranjang</h5>
      <table class="table table-sm">
        <thead>
          <tr>
            <th>Produk</th>
            <th>Jumlah</th>
            <th>Keterangan</th>
            <th>No Meja</th>
            <th>Total</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in cart" :key="index">
            <td>{{ item.nama }}</td>
            <td>
              <input
                type="number"
                v-model.number="item.jumlah"
                class="form-control form-control-sm"
                min="1"
                @change="simpanCart"
              />
            </td>
            <td>
              <input
                type="text"
                v-model="item.keterangan"
                class="form-control form-control-sm"
                @change="simpanCart"
              />
            </td>
            <td>
              <input
                type="number"
                v-model.number="item.noMeja"
                class="form-control form-control-sm"
                min="1"
                @change="simpanCart"
              />
            </td>
            <td>Rp {{ item.harga * item.jumlah }}</td>
            <td>
              <button class="btn btn-danger btn-sm" @click="hapusItem(index)">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="text-end mt-2">
        <strong>Total: Rp {{ totalHarga }}</strong>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["product"],
  data() {
    return {
      jumlah: 1,
      keterangan: "",
      noMeja: "",
      totalMeja: 20, // bisa diubah sesuai jumlah meja
      cart: [],
    };
  },
  computed: {
    totalHarga() {
      return this.cart.reduce((t, i) => t + i.harga * i.jumlah, 0);
    },
  },
  methods: {
    tambahKeKeranjang() {
      if (this.jumlah < 1) {
        alert("Jumlah harus minimal 1.");
        return;
      }
      if (!this.noMeja) {
        alert("Pilih nomor meja terlebih dahulu!");
        return;
      }

      const index = this.cart.findIndex(
        (item) =>
          item.id === this.product.id &&
          item.keterangan === this.keterangan &&
          item.noMeja === this.noMeja
      );

      if (index !== -1) {
        this.cart[index].jumlah += this.jumlah;
      } else {
        this.cart.push({
          id: this.product.id,
          nama: this.product.nama,
          harga: this.product.harga,
          jumlah: this.jumlah,
          keterangan: this.keterangan,
          noMeja: this.noMeja,
        });
      }

      this.simpanCart();

      alert(`${this.product.nama} (${this.jumlah}x) ditambahkan ke keranjang.`);

      // Reset input
      this.jumlah = 1;
      this.keterangan = "";
      this.noMeja = "";
    },
    hapusItem(index) {
      if (confirm("Yakin ingin menghapus item ini?")) {
        this.cart.splice(index, 1);
        this.simpanCart();
      }
    },
    simpanCart() {
      localStorage.setItem("cart", JSON.stringify(this.cart));
    },
    loadCart() {
      this.cart = JSON.parse(localStorage.getItem("cart")) || [];
    },
  },
  mounted() {
    this.loadCart();
  },
};
</script>

<style scoped>
.card {
  max-width: 600px;
  margin: auto;
}
</style>
