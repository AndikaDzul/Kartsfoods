<template>
  <div id="app">
    <router-view />
    <Footer /> <!-- Komponen yang kita panggil -->
  </div>
</template>

<script>
import Footer from './components/Footer.vue' // ✅ Path sudah benar

export default {
  components: {
    Footer // ✅ sudah terdaftar
  }
}
</script>
