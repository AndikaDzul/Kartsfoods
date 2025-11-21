<template>
  <div>
    <!-- NAVBAR -->
    <nav class="navbar navbar-expand-lg premium-navbar shadow-lg fixed-top">
      <div class="container">
        <!-- BRAND -->
        <router-link class="navbar-brand brand-text" to="/home">
          🍽️ Kart's Foods
        </router-link>

        <!-- TOGGLER MOBILE -->
        <button
          class="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- NAVBAR CONTENT -->
        <div class="collapse navbar-collapse" id="navbarContent">
          <!-- MENU KIRI -->
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <router-link class="nav-link premium-link" to="/home">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link premium-link" to="/foods">Foods</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link premium-link" to="/drinks">Minuman</router-link>
            </li>
          </ul>

          <!-- MENU KANAN -->
          <ul class="navbar-nav ms-auto align-items-center">
            <!-- CHATBOT BUTTON -->
            <li class="nav-item me-3">
             
            </li>

            <!-- KERANJANG -->
            <li class="nav-item me-3 cart-item">
              <router-link class="nav-link premium-link position-relative d-flex align-items-center" to="/cart">
                <i class="bi bi-bag fs-5 cart-icon"></i>
                <transition name="pop">
                  <span v-if="cartCount > 0" class="badge premium-badge rounded-pill">
                    {{ cartCount }}
                  </span>
                </transition>
              </router-link>
            </li>

         <!-- DROPDOWN USER -->
<li class="nav-item dropdown" v-if="user">
  <a
    class="nav-link dropdown-toggle premium-link"
    href="#"
    role="button"
    data-bs-toggle="dropdown"
    aria-expanded="false"
    @click.prevent
  >
    👤 {{ user.name || user.email }}
  </a>
  <ul class="dropdown-menu premium-dropdown dropdown-menu-end">
    <li><router-link class="dropdown-item premium-dropdown-item" to="/profile">👤 Profil Saya</router-link></li>
    <li><router-link class="dropdown-item premium-dropdown-item" to="/settings">⚙️ Pengaturan</router-link></li>
    <li><router-link class="dropdown-item premium-dropdown-item" to="/scan">📷 Scan Barcode</router-link></li>
    <li><router-link class="dropdown-item premium-dropdown-item" to="/login-cashier">👨‍💼 Login Kasir</router-link></li>
    <li><router-link class="dropdown-item premium-dropdown-item" to="/order-history">📝 Riwayat Pesanan</router-link></li>
    
    <!-- TOMBOL CHATBOT DI SINI -->
    <li>
      <button 
        class="dropdown-item btn btn-warning w-100 my-1 text-start"
        @click="showChatbot = true"
      >
        💬 Chatbot
      </button>
    </li>

    <li><hr class="dropdown-divider" /></li>
    <li><button class="dropdown-item text-danger premium-dropdown-item" @click="logout">🚪 Logout</button></li>
  </ul>
</li>


            <!-- LOGIN -->
            <li v-else class="nav-item">
              <router-link class="btn btn-outline-light premium-login-btn" to="/login">
                Login
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Overlay loading -->
    <div v-if="loading" class="overlay">
      <div class="spinner-border text-light" role="status"></div>
    </div>

    <!-- CHATBOT MODAL -->
    <div v-if="showChatbot" class="chatbot-modal">
      <div class="chatbot-box shadow-lg">

        <!-- HEADER -->
        <div class="chatbot-header d-flex justify-content-between align-items-center">
          <strong>🤖 Kart's Bot</strong>
          <button class="btn btn-sm btn-danger" @click="showChatbot = false">X</button>
        </div>

        <!-- CHAT AREA -->
        <div class="chatbot-messages" ref="msgScroll">
          <div
            v-for="(msg, i) in messages"
            :key="i"
            :class="['chat-msg', msg.sender]"
          >
            {{ msg.text }}
          </div>
        </div>

        <!-- INPUT + TOMBOL WHATSAPP -->
        <div class="chatbot-input-area d-flex flex-column">
          <div class="d-flex">
            <input
              v-model="chatInput"
              @keyup.enter="sendMessage"
              class="form-control"
              placeholder="Ketik pesan..."
            />
            <button class="btn btn-primary ms-2" @click="sendMessage">Kirim</button>
          </div>

          <!-- TOMBOL KIRIM KE WHATSAPP -->
          <a
            v-if="messages.length"
            :href="whatsappLink"
            target="_blank"
            class="btn btn-success mt-2 w-100"
          >
            💬 Kirim ke WhatsApp
          </a>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: "AppNavbar",
  data() {
    return {
      cartCount: 0,
      user: null,
      loading: false,
      showChatbot: false,
      chatInput: "",
      messages: [],
    };
  },
  created() {
    this.loadUser();
    this.updateCartCount();
    window.addEventListener("storage", this.updateCartCount);
  },
  methods: {
    loadUser() {
      const data = localStorage.getItem("user");
      if (data) this.user = JSON.parse(data);
    },
    updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      this.cartCount = cart.reduce((total, item) => total + item.jumlah, 0);
    },
    logout() {
      this.loading = true;
      setTimeout(() => {
        localStorage.removeItem("user");
        localStorage.removeItem("auth");
        localStorage.removeItem("cart");
        this.user = null;
        this.loading = false;
        this.$router.push("/login");
      }, 1000);
    },

    /* CHATBOT FUNCTION */
    async sendMessage() {
      if (!this.chatInput.trim()) return;

      this.messages.push({
        sender: "user",
        text: this.chatInput,
      });

      const text = this.chatInput;
      this.chatInput = "";

      try {
        const res = await fetch("http://localhost:3000/chatbot/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text }),
        });

        const botReply = await res.json();

        this.messages.push({
          sender: "bot",
          text: botReply.message,
        });

      } catch (e) {
        this.messages.push({
          sender: "bot",
          text: " Ada yang bisa saya bantu kakak,saat ini server sedang eror chat lewat WhatsApp Saja.",
        });
      }

      this.$nextTick(() => {
        const container = this.$refs.msgScroll;
        container.scrollTop = container.scrollHeight;
      });
    },
  },
  computed: {
    // Membuat link WhatsApp dengan semua chat terakhir
    whatsappLink() {
      const phone = "6281322233928"; // ganti dengan nomor tujuan
      const text = this.messages
        .map(msg => `${msg.sender === "user" ? "Anda" : "Bot"}: ${msg.text}`)
        .join("%0A"); // %0A = new line
      return `https://wa.me/${phone}?text=${text}`;
    }
  },
  beforeUnmount() {
    window.removeEventListener("storage", this.updateCartCount);
  },
};
</script>

<style scoped>
/* NAVBAR PREMIUM */
.premium-navbar {
  background: rgba(20, 20, 20, 0.8);
  backdrop-filter: blur(15px);
  padding: 10px 0;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
  z-index: 1000;
}

.premium-navbar .navbar-brand {
  font-weight: 800;
  font-size: 1.4rem;
  letter-spacing: 1px;
  color: #ffd700 !important;
  text-shadow: 0 0 8px rgba(255, 215, 0, 0.6);
  transition: transform 0.2s ease;
}
.premium-navbar .navbar-brand:hover {
  transform: scale(1.05);
}

/* MENU NAVBAR */
.premium-link {
  color: #f2f2f2 !important;
  font-weight: 500;
  transition: all 0.3s ease;
}
.premium-link:hover {
  color: #ffd700 !important;
  text-shadow: 0 0 8px rgba(255, 215, 0, 0.7);
  transform: translateY(-2px);
}

/* BADGE KERANJANG */
.premium-badge {
  background-color: #ffd700 !important;
  color: black !important;
  font-weight: bold;
  font-size: 0.75rem;
  min-width: 18px;
  height: 18px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 4px;
  position: absolute;
  top: -5px;
  right: -5px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  transition: transform 0.3s ease;
}

/* DROPDOWN */
.premium-dropdown {
  background: rgba(30,30,30,0.95);
  border: 1px solid #ffd700;
  backdrop-filter: blur(5px);
  transition: all 0.3s ease;
}
.premium-dropdown-item {
  color: #f2f2f2 !important;
  transition: all 0.3s ease;
}
.premium-dropdown-item:hover {
  color: #ffd700 !important;
  background-color: rgba(255, 215, 0, 0.1);
}

/* LOGIN BUTTON */
.premium-login-btn {
  border-color: #ffd700 !important;
  color: #ffd700 !important;
  transition: all 0.3s ease;
}
.premium-login-btn:hover {
  background-color: #ffd700 !important;
  color: #141414 !important;
  transform: scale(1.05);
}

/* CHATBOT MODAL */
.chatbot-modal {
  position: fixed;
  bottom: 25px;
  right: 25px;
  z-index: 2000;
}

.chatbot-box {
  width: 320px;
  height: 420px;
  background: #222;
  color: white;
  border-radius: 15px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.chatbot-header {
  background: #ffd700;
  color: black;
  padding: 10px;
}

.chatbot-messages {
  flex: 1;
  padding: 10px;
  overflow-y: auto;
  background: #333;
}

.chat-msg {
  padding: 8px 10px;
  border-radius: 10px;
  margin-bottom: 10px;
  max-width: 75%;
}

.chat-msg.user {
  background: #ffd700;
  color: black;
  align-self: flex-end;
}

.chat-msg.bot {
  background: #444;
  align-self: flex-start;
}

.chatbot-input-area {
  padding: 10px;
  background: #222;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(3px);
  background: rgba(14, 92, 194, 0.5);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
