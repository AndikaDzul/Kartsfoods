  <template>
    <div class="home">
      <AppNavbar />
      <div class="container">
        <Hero />

        <div class="row mt4">
          <div class="col">
            <h2>Best <strong>Foods</strong></h2>
          </div>
          <div class="col">
            <router-link to="/foods" class="btn btn-success float-right"
              ><i class="bi bi-eye"></i> Lihat Semua</router-link
            >
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-md-4 mt-4 " v-for="product in products" :key="product.id">
            <CardProduct :product="product" />
          </div>
        </div>
      </div>
    </div>
  </template>

  <script>
  // @ adalah alias untuk /src (default Vue CLI)
  import AppNavbar from "@/components/AppNavbar.vue";
  import Hero from "@/components/Hero.vue";
  import CardProduct from "@/components/CardProduct.vue";
  import axios from "axios";

  export default {
    name: "HomeView", // ✅ Gunakan nama multi-word
    components: {
      AppNavbar,
      Hero,
      CardProduct
    },
    data() {
      return {
        products: []
      }
    },
    methods:{
      setProducts(data) {
        this.products = data 
      }
    },
  mounted() {
    axios
      .get("http://localhost:3000/best-products")
      .then((response) => this.setProducts(response.data))
      .catch((error) => console.log(error))
  },
  };
  </script>