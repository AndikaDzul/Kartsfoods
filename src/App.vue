<template>
  <div id="app">
    <router-view />
    <Footer /> 
  </div>
</template>

<script>
import Footer from './components/Footer.vue' // ✅ Path sudah benar

export default {
  components: {
    Footer 
  }
}
</script>
