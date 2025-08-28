const { defineConfig } = require('@vue/cli-service')

// baca dari .env
const ngrokUrl = process.env.VUE_APP_NGROK_URL

// parsing ngrokUrl ke object agar sesuai schema
let wsOptions = false
if (ngrokUrl) {
  const url = new URL(ngrokUrl)

  // tentukan protocol & port
  const isHttps = url.protocol === "https:"
  wsOptions = {
    protocol: isHttps ? "wss" : "ws",
    hostname: url.hostname,
    port: url.port ? String(url.port) : (isHttps ? "443" : "80"), // ✅ selalu string
    pathname: "/ws"
  }
}

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    host: "0.0.0.0",
    port: 8080,
    allowedHosts: "all",
    client: {
      webSocketURL: wsOptions
    }
  }
})
