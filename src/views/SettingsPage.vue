<template>
  <div class="container mt-5 p-4 rounded shadow-sm mobile-box">

    <!-- Tombol Kembali -->
    <button class="btn btn-secondary mb-4" @click="goBack">
      ← {{ texts.back }}
    </button>

    <h2 class="mb-4 text-center">{{ texts.title }}</h2>

    <!-- 🟦 TOPIK PENDAHULUAN -->
    <div class="mb-4">
      <h5>{{ texts.introTitle }}</h5>
      <p class="text-muted intro-text">
        {{ texts.introDesc }}
      </p>
    </div>

    <hr>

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

    <hr>

    <!-- Tambahan: Kebijakan Privasi -->
    <div class="mb-4">
      <h5>{{ texts.privacyTitle }}</h5>
      <button class="btn btn-outline-dark w-100" @click="showPrivacy = true">
        📄 {{ texts.privacyBtn }}
      </button>
    </div>

    <!-- Tambahan: Pengaduan -->
    <div class="mb-4">
      <h5>{{ texts.complainTitle }}</h5>
      <button class="btn btn-outline-danger w-100" @click="showComplaint = true">
        ☎️ {{ texts.complainBtn }}
      </button>
    </div>

    <!-- Modal Kebijakan Privasi -->
    <div v-if="showPrivacy" class="modal-overlay">
      <div class="modal-box mobile-modal">
        <h4 class="mb-3 text-center">📄 {{ texts.privacyTitle }}</h4>

        <!-- Pendahuluan panjang -->
        <p class="privacy-intro">
          {{ texts.privacyIntro }}
        </p>

        <!-- Isi utama tetap -->
        <p class="mt-3">
          {{ texts.privacyMain }}
        </p>

        <button class="btn btn-secondary mt-4 w-100" @click="showPrivacy = false">
          {{ texts.close }}
        </button>
      </div>
    </div>

    <!-- Modal Pengaduan -->
    <div v-if="showComplaint" class="modal-overlay">
      <div class="modal-box mobile-modal">
        <h4 class="mb-3 text-center">☎️ {{ texts.complainTitle }}</h4>
        <p>
          Jika Anda memiliki keluhan atau pertanyaan mengenai aplikasi,
          silakan pilih metode pengaduan di bawah ini.
        </p>

        <a
          :href="`https://wa.me/6281322233928?text=Halo,%20saya%20ingin%20mengajukan%20keluhan%20tentang%20aplikasi.`"
          target="_blank"
          class="btn btn-success w-100 mt-2"
        >
          💬 Chat WhatsApp
        </a>

        <a
          :href="`mailto:dika70287@gmail.com?subject=Pengaduan%20Aplikasi&body=Halo,%20saya%20ingin%20menyampaikan%20keluhan%20tentang%20aplikasi.`"
          class="btn btn-primary w-100 mt-3"
        >
          📧 Kirim Email
        </a>

        <button class="btn btn-secondary mt-3 w-100" @click="showComplaint = false">
          {{ texts.close }}
        </button>
      </div>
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
      showPrivacy: false,
      showComplaint: false,

      texts: {},
      translations: {
        id: {
          back: "Kembali",
          title: "Pengaturan Latar",

          introTitle: "Pendahuluan",
          introDesc:
            "Halaman ini digunakan untuk mengatur preferensi tampilan aplikasi Anda, termasuk warna latar, bahasa, kebijakan privasi, dan metode pengaduan. Silakan sesuaikan sesuai kebutuhan Anda.",

          bgColor: "Warna Latar",
          yellow: "Kuning",
          blue: "Biru",
          white: "Putih",
          language: "Bahasa",

          privacyTitle: "Kebijakan Privasi",
          privacyBtn: "Buka Kebijakan Privasi",

          /* ⭐ Pendahuluan Panjang Kebijakan Privasi */
          privacyIntro:
            "Dalam aplikasi ini, kami berkomitmen untuk menjaga dan melindungi data pribadi Anda. Kebijakan privasi ini dibuat untuk memberikan pemahaman yang jelas mengenai bagaimana informasi Anda dikumpulkan, digunakan, disimpan, serta dilindungi. Kami percaya bahwa setiap pengguna berhak mendapatkan transparansi penuh terkait aktivitas pengelolaan data. Selain itu, kami memastikan bahwa setiap proses berjalan sesuai dengan standar keamanan dan etika digital modern. Dengan menggunakan aplikasi ini, Anda menyetujui proses pengolahan data sebagaimana dijelaskan dalam kebijakan ini.",

          /* ⭐ Isi utama tetap */
          privacyMain:
            "Kami menghargai privasi Anda. Data yang dikumpulkan hanya digunakan untuk meningkatkan pengalaman pengguna dan tidak akan dibagikan kepada pihak ketiga tanpa izin Anda.",

          complainTitle: "Pengaduan Aplikasi",
          complainBtn: "Hubungi WhatsApp / Email",

          close: "Tutup",
        },

        en: {
          back: "Back",
          title: "Background Settings",

          introTitle: "Introduction",
          introDesc:
            "This page allows you to customize your app preferences, including background color, language options, privacy policy, and complaint submission methods. Adjust the settings as needed.",

          bgColor: "Background Color",
          yellow: "Yellow",
          blue: "Blue",
          white: "White",
          language: "Language",

          privacyTitle: "Privacy Policy",
          privacyBtn: "Open Privacy Policy",

          privacyIntro:
            "In this application, we are committed to protecting your personal data. This privacy policy aims to provide clear information about how your data is collected, used, stored, and protected. We believe every user deserves full transparency regarding data management activities. We ensure that all processes follow modern digital security and ethical standards. By using this application, you agree to the data processing described in this policy.",

          privacyMain:
            "We respect your privacy. The collected data is only used to improve the user experience and will not be shared with third parties without your permission.",

          complainTitle: "Application Complaint",
          complainBtn: "Contact WhatsApp / Email",

          close: "Close",
        },
      },
    };
  },

  mounted() {
    const savedLang = localStorage.getItem("language");
    if (savedLang) this.language = savedLang;

    const savedBg = localStorage.getItem("bgColor");
    if (savedBg) this.bgColor = savedBg;

    this.updateTexts();
    this.applyBackground();
  },

  methods: {
    goBack() {
      this.$router.back();
    },

    setBackground(color) {
      this.bgColor = color;
      localStorage.setItem("bgColor", color);
      this.applyBackground();
    },

    applyBackground() {
      document.body.style.backgroundColor = this.bgColor;
    },

    setLanguage(lang) {
      this.language = lang;
      localStorage.setItem("language", lang);
      this.updateTexts();
    },

    updateTexts() {
      this.texts = this.translations[this.language];
    },
  },
};
</script>

<style scoped>
/* Mobile style utama */
.mobile-box {
  border-radius: 16px;
  padding: 20px;
  background: white;
  max-width: 480px;
  margin: auto;
}

.intro-text {
  font-size: 14px;
  line-height: 1.5;
}

/* Modal styling */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

/* Mobile card modal */
.mobile-modal {
  background: #ffffff;
  width: 92%;
  max-width: 420px;
  border-radius: 20px;
  padding: 25px;
  text-align: left;
  animation: slideUp 0.25s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.privacy-intro {
  font-size: 14px;
  line-height: 1.6;
  font-weight: 500;
  color: #444;
}

@keyframes slideUp {
  from {
    transform: translateY(40px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
