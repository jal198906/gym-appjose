import os from "node:os";
import { env } from "./shared/config/env";
import { createApp } from "./shared/http/app";

function getLocalIp(): string {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}

const app = createApp();
const host = "0.0.0.0";
const port = env.PORT;
const localIp = getLocalIp();

app.listen(port, host, () => {
  console.log("\n========================================================");
  console.log("           JOSE LARA BACKEND INICIADO                    ");
  console.log("========================================================");
  console.log(` 💻 URL Local (Navegador):         http://localhost:${port}`);
  console.log(` 📱 URL Red Local (Ionic / Móvil):   http://${localIp}:${port}`);
  console.log(` ⚡ Función con Todos los Datos:   http://localhost:${port}/api/resumen-general`);
  console.log(` 🩺 Health Check:                  http://localhost:${port}/api/health`);
  console.log(` 📚 Documentación Interactiva:     http://localhost:${port}/docs`);
  console.log("========================================================\n");
});
