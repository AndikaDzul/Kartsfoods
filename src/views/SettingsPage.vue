<template>
  <div class="container mt-5 p-4 rounded shadow-sm" style="max-width: 500px; background-color: white;">
    <!-- Tombol Kembali -->
    <button class="btn btn-secondary mb-4" @click="goBack">
      ← {{ texts.back }}
    </button>

    <h2 class="mb-4 text-center">{{ texts.title }}</h2>

    <!-- Pengaturan Warna Latar -->
    <div class="mb-4">
      <h5>{{ texts.bgColor }}</h5>
      <button
        class="btn me-2"
        :class="{'btn-warning': true, active: bgColor==='yellow'}"
        @click="setBackground('yellow')"
      >
        {{ texts.yellow }}
      </button>
      <button
        class="btn me-2"
        :class="{'btn-primary': true, active: bgColor==='blue'}"
        @click="setBackground('blue')"
      >
        {{ texts.blue }}
      </button>
      <button
        class="btn btn-light border"
        :class="{active: bgColor==='white'}"
        @click="setBackground('white')"
      >
        {{ texts.white }}
      </button>
    </div>

    <hr>

    <!-- Pengaturan Bahasa -->
    <div class="mb-4">
      <h5>{{ texts.language }}</h5>
      <button
        class="btn me-2"
        :class="{'btn-outline-primary': true, active: language==='id'}"
        @click="setLanguage('id')"
      >
        🇮🇩 Indonesia
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{active: language==='en'}"
        @click="setLanguage('en')"
      >
        🇬🇧 English
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "SettingsPage",
  data() {
    return {
      language: "id",
      bgColor: "white",
      texts: {},
      translations: {
        id: {
          back: "Kembali",
          title: "Pengaturan Latar",
          bgColor: "Warna Latar",
          yellow: "Kuning",
          blue: "Biru",
          white: "Putih",
          language: "Bahasa",
        },
        en: {
          back: "Back",
          title: "Background Settings",
          bgColor: "Background Color",
          yellow: "Yellow",
          blue: "Blue",
          white: "White",
          language: "Language",
        },
      },
    };
  },
  mounted() {
    // Restore bahasa sebelumnya
    const savedLang = localStorage.getItem("language");
    if (savedLang) this.language = savedLang;

    // Restore warna latar sebelumnya
    const savedBg = localStorage.getItem("bgColor");
    if (savedBg) this.bgColor = savedBg;

    this.updateTexts();
    this.applyBackground();
  },
  methods: {
    goBack() {
      this.$router.back();
    },

    // Ganti warna latar
    setBackground(color) {
      this.bgColor = color;
      localStorage.setItem("bgColor", color);
      this.applyBackground();
    },

    applyBackground() {
      document.body.style.backgroundColor = this.bgColor;
    },

    // Ganti bahasa
    setLanguage(lang) {
      this.language = lang;
      localStorage.setItem("language", lang);
      this.updateTexts();
    },

    // Update teks sesuai bahasa
    updateTexts() {
      this.texts = this.translations[this.language];
    },
  },
};
</script>

<style scoped>
.container {
  background-color: white;
}

/* Highlight tombol aktif */
button.active {
  opacity: 0.8;
  transform: scale(1.05);
}
</style>
