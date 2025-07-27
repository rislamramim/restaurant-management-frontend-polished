<<<<<<< HEAD
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
=======
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 5173
//   }
// })
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
>>>>>>> faea942a8d9e1ca1c49dca9503ec8725d8f4b259

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD
})
=======
  server: {
    port: 5173,
    hmr: {
      protocol: 'ws', // Ensure it uses the WebSocket protocol
      host: 'localhost', // Set host as localhost if necessary
    }
  }
});
>>>>>>> faea942a8d9e1ca1c49dca9503ec8725d8f4b259
