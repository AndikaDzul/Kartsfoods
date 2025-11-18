<template>
  <div class="scanner-wrapper">
    <h3 class="text-center mb-3 text-light">📷 Scan Barcode</h3>

    <!-- Kamera Scanner -->
    <video ref="videoRef" class="video-preview" autoplay></video>

    <!-- Tombol Kembali -->
    <div class="text-center mt-4">
      <button class="btn btn-light px-4 py-2 fw-bold" @click="goBack">
        ← Kembali
      </button>
    </div>
  </div>
</template>

<script>
import { BrowserMultiFormatReader } from "@zxing/browser";

export default {
  name: "BarcodeScanner",
  data() {
    return {
      codeReader: null,
      isScanning: false,
    };
  },
  mounted() {
    this.startScanner();
  },
  beforeUnmount() {
    this.stopScanner();
  },
  methods: {
    async startScanner() {
      this.codeReader = new BrowserMultiFormatReader();

      try {
        const devices = await this.codeReader.listVideoInputDevices();

        if (!devices.length) {
          alert("❌ Kamera tidak ditemukan di perangkat Anda.");
          return;
        }

        // Pilih kamera belakang jika tersedia
        const backCamera =
          devices.find((d) =>
            d.label.toLowerCase().includes("back") ||
            d.label.toLowerCase().includes("rear")
          ) || devices[devices.length - 1];

        this.isScanning = true;

        // Mulai scanning
        this.codeReader.decodeFromVideoDevice(
          backCamera.deviceId,
          this.$refs.videoRef,
          (result, err) => {
            if (result) {
              const scanned = result.text.trim();
              console.log("✅ Barcode terdeteksi:", scanned);
              this.handleScan(scanned);
              this.stopScanner();
            }

            // eslint-disable-next-line no-unused-vars
            if (err) {
              // Abaikan error minor saat kamera membaca
            }
          }
        );
      } catch (error) {
        console.error("❌ Gagal mengakses kamera:", error);
        alert("Tidak dapat membuka kamera. Periksa izin browser.");
      }
    },

    stopScanner() {
      if (this.codeReader) {
        try {
          this.codeReader.reset();
          this.isScanning = false;
          console.log("📴 Kamera dimatikan.");
        } catch (error) {
          console.warn("Gagal menghentikan kamera:", error);
        }
      }
    },

    handleScan(scannedText) {
      const upperText = scannedText.toUpperCase();

      // 🔗 Redirect sesuai isi barcode
      if (upperText === "LOGIN") {
        this.$router.push("/login");
      } else if (upperText === "FOODS") {
        this.$router.push("/foods");
      } else if (upperText.startsWith("HTTP")) {
        window.open(scannedText, "_blank");
      } else {
        alert(`Barcode tidak dikenali: ${scannedText}`);
      }
    },

    goBack() {
      this.stopScanner();
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
.scanner-wrapper {
  min-height: 100vh;
  background: linear-gradient(135deg, #0061ff, #60efff);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 30px;
}

.video-preview {
  width: 100%;
  max-width: 420px;
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.35);
  border: 3px solid white;
}

h3 {
  font-weight: bold;
  color: #ffffff;
}
</style>
