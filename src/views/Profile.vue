<template>
  <div class="container mt-5" style="max-width: 500px;">
    <button class="btn btn-secondary mb-3" @click="goBack">
      ← Kembali
    </button>

    <h2 class="mb-4 text-center">Profil Saya</h2>

    <div class="text-center mb-3">
      <img
        v-if="user.image"
        :src="user.image"
        alt="Foto Profil"
        class="rounded-circle border"
        style="width: 120px; height: 120px; object-fit: cover;"
      />
      <div v-else class="text-muted">Belum ada foto profil</div>
    </div>

    <div class="mb-3">
      <label>Foto Profil</label>
      <input
        type="file"
        accept="image/*"
        @change="onImageChange"
        class="form-control"
      />
    </div>

    <div class="mb-3">
      <label>Nama</label>
      <input
        type="text"
        v-model="user.name"
        class="form-control"
        placeholder="Masukkan nama lengkap"
      />
    </div>

    <div class="mb-3">
      <label>Tanggal Lahir</label>
      <input type="date" v-model="user.birthdate" class="form-control" />
    </div>

    <div class="mb-3">
      <label>No HP</label>
      <input
        type="tel"
        v-model="user.phone"
        class="form-control"
        placeholder="Contoh: 08123456789"
      />
    </div>

    <div class="d-flex gap-2">
      <button class="btn btn-success flex-fill" @click="saveProfile">
        💾 Simpan Profil
      </button>
      <button class="btn btn-danger flex-fill" @click="resetProfile">
        🔄 Reset Profil
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "UserProfile",
  data() {
    return {
      user: {
        name: "",
        birthdate: "",
        phone: "",
        image: "",
      },
      apiUrl: "https://backend-kulineran-complited.vercel.app",
    };
  },
  mounted() {
    const saved = localStorage.getItem("userProfile");
    if (saved) {
      this.user = JSON.parse(saved);
    }
  },
  methods: {
    goBack() {
      this.$router.back();
    },
    onImageChange(event) {
      const file = event.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          alert("⚠️ Ukuran foto terlalu besar, maksimal 2MB.");
          return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
          this.user.image = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },
    async saveProfile() {
      if (!this.user.name || !this.user.birthdate || !this.user.phone) {
        alert("⚠️ Semua field harus diisi!");
        return;
      }

      try {
        localStorage.setItem("userProfile", JSON.stringify(this.user));
        const res = await axios.post(this.apiUrl, this.user, {
          headers: { "Content-Type": "application/json" },
        });
        alert("✅ Profil berhasil disimpan ke database!");
        console.log("Respon backend:", res.data);
      } catch (err) {
        console.error("❌ Gagal simpan ke backend:", err);
        alert("❌ Gagal menyimpan ke database!");
      }
    },
    resetProfile() {
      this.user = { name: "", birthdate: "", phone: "", image: "" };
      localStorage.removeItem("userProfile");
      alert("🔄 Profil berhasil direset!");
    },
  },
};
</script>
