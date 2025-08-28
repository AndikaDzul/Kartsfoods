<template>
  <div class="container mt-5 p-4 rounded shadow-sm" style="max-width: 500px; background-color: white;">
    <!-- Tombol Kembali -->
    <button class="btn btn-secondary mb-4" @click="goBack">
      ← Kembali
    </button>

    <h2 class="mb-4 text-center">Pengaturan Akun & Latar</h2>

    <!-- Pengaturan Warna Latar -->
    <div class="mb-4">
      <h5>Warna Latar</h5>
      <button class="btn btn-warning me-2" @click="setBackground('yellow')">Kuning</button>
      <button class="btn btn-primary me-2" @click="setBackground('blue')">Biru</button>
      <button class="btn btn-light border" @click="setBackground('white')">Putih</button>
    </div>

    <hr>

    <!-- Ubah Email -->
    <div class="mb-3">
      <h5>Ubah Email</h5>
      <input type="email" v-model="email" class="form-control mb-2" />
      <button class="btn btn-success w-100" @click="updateEmail">Simpan Email</button>
    </div>

    <!-- Ubah Password -->
    <div class="mb-3">
      <h5>Ubah Password</h5>
      <input type="password" v-model="password" placeholder="Password Baru" class="form-control mb-2" />
      <button class="btn btn-success w-100" @click="updatePassword">Simpan Password</button>
    </div>

    <hr>

    <!-- Tampilkan isi localStorage -->
    <div class="mt-4">
      <h5>📦 Data LocalStorage</h5>
      <pre>{{ localStorageData }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  name: "SettingsPage",
  data() {
    return {
      email: "",
      password: "",
      user: null,
      localStorageData: {}, // untuk menampilkan isi localStorage
    };
  },
  mounted() {
    // Ambil data user dari localStorage (dummy user)
    const userData = localStorage.getItem("user");
    if (userData) {
      this.user = JSON.parse(userData);
      this.email = this.user.email;
    } else {
      // Jika belum ada, buat dummy user
      this.user = { email: "user@example.com", password: "123456" };
      localStorage.setItem("user", JSON.stringify(this.user));
      this.email = this.user.email;
    }

    // Restore warna latar sebelumnya
    this.restoreBackground();

    // Default body background
    document.body.style.backgroundColor = '#f8f9fa';

    // Tampilkan storage saat pertama kali load
    this.refreshLocalStorage();
  },
  methods: {
    goBack() {
      this.$router.back();
    },

    // Ganti warna latar
    setBackground(color) {
      document.body.style.backgroundColor = color;
      localStorage.setItem("bgColor", color);
      this.refreshLocalStorage();
    },
    restoreBackground() {
      const savedColor = localStorage.getItem("bgColor");
      if (savedColor) document.body.style.backgroundColor = savedColor;
    },

    // Update email tanpa backend
    updateEmail() {
      if (!this.email) return alert("Email tidak boleh kosong");
      this.user.email = this.email;
      localStorage.setItem("user", JSON.stringify(this.user));
      alert("Email berhasil diperbarui (disimpan di localStorage)");
      this.refreshLocalStorage();
    },

    // Update password tanpa backend
    updatePassword() {
      if (!this.password) return alert("Password tidak boleh kosong");
      this.user.password = this.password;
      localStorage.setItem("user", JSON.stringify(this.user));
      this.password = "";
      alert("Password berhasil diperbarui (disimpan di localStorage)");
      this.refreshLocalStorage();
    },

    // Ambil ulang isi localStorage
    refreshLocalStorage() {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        data[key] = localStorage.getItem(key);
      }
      this.localStorageData = data;
    },
  },
};
</script>
