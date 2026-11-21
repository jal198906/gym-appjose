import http from "node:http";
import { createApp } from "../src/shared/http/app";

interface ApiResponse {
  status: number;
  data: any;
}

function request(
  server: http.Server,
  method: string,
  path: string,
  body?: any,
  token?: string
): Promise<ApiResponse> {
  return new Promise((resolve, reject) => {
    const address = server.address();
    if (!address || typeof address === "string") {
      return reject(new Error("Servidor no listo"));
    }

    const payload = body ? JSON.stringify(body) : undefined;
    const headers: Record<string, string> = {
      Accept: "application/json, text/html",
    };

    if (payload) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = Buffer.byteLength(payload).toString();
    }

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const req = http.request(
      {
        host: "127.0.0.1",
        port: address.port,
        method,
        path,
        headers,
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => (raw += chunk));
        res.on("end", () => {
          let parsed = raw;
          try {
            parsed = JSON.parse(raw);
          } catch {
            // Es HTML o texto plano
          }
          resolve({ status: res.statusCode || 0, data: parsed });
        });
      }
    );

    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function run() {
  console.log("Iniciando pruebas de todos los endpoints...\n");
  const app = createApp();
  const server = http.createServer(app);

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));

  let testsPassed = 0;
  let totalTests = 0;

  function assert(name: string, condition: boolean, detail: string = "") {
    totalTests++;
    if (condition) {
      console.log(`  ✅ [PASS] ${name}`);
      testsPassed++;
    } else {
      console.error(`  ❌ [FAIL] ${name} -> ${detail}`);
    }
  }

  try {
    // 1. Health
    const health = await request(server, "GET", "/api/health");
    assert("GET /api/health", health.status === 200 && health.data?.status === "ok");

    // 2. Attribution
    const attr = await request(server, "GET", "/api/attribution");
    assert("GET /api/attribution", attr.status === 200 && !!attr.data?.license);

    // 3. Documentación interactiva
    const docs = await request(server, "GET", "/docs");
    assert("GET /docs (HTML)", docs.status === 200 && typeof docs.data === "string" && docs.data.includes("Gym App API"));

    const docsResumen = await request(server, "GET", "/docs/resumen-general");
    assert("GET /docs/resumen-general (HTML)", docsResumen.status === 200 && typeof docsResumen.data === "string" && docsResumen.data.includes("Resumen General"));

    // 4. Autenticación (Login o Registro de usuario demo)
    const testEmail = "demo@gymapp.com";
    const testPassword = "passwordSeguro123";
    let token = "";

    // Intentamos login primero
    let authRes = await request(server, "POST", "/api/auth/login", {
      email: testEmail,
      password: testPassword,
    });

    if (authRes.status !== 200) {
      // Si no existe, lo registramos
      authRes = await request(server, "POST", "/api/auth/register", {
        email: testEmail,
        password: testPassword,
        name: "Atleta Demo",
      });
    }

    assert("POST /api/auth/login o register", authRes.status === 200 || authRes.status === 201);
    token = authRes.data?.accessToken;
    assert("Obtención de accessToken JWT", !!token);

    // 5. Usuario autenticado
    const me = await request(server, "GET", "/api/users/me", undefined, token);
    assert("GET /api/users/me", me.status === 200 && me.data?.email === testEmail);

    // 6. Ejercicios (listado y filtros)
    const exercises = await request(server, "GET", "/api/exercises?limit=5", undefined, token);
    assert("GET /api/exercises?limit=5", exercises.status === 200 && Array.isArray(exercises.data?.items) && exercises.data.items.length > 0);

    const firstExercise = exercises.data?.items?.[0];
    const exerciseSlug = firstExercise?.slug;
    const exerciseId = firstExercise?.id;

    if (exerciseSlug) {
      const singleEx = await request(server, "GET", `/api/exercises/${exerciseSlug}`, undefined, token);
      assert(`GET /api/exercises/${exerciseSlug}`, singleEx.status === 200 && singleEx.data?.slug === exerciseSlug);
    }

    const filters = await request(server, "GET", "/api/exercises/filters", undefined, token);
    assert("GET /api/exercises/filters", filters.status === 200 && Array.isArray(filters.data?.muscles));

    // 7. Favoritos
    if (exerciseId) {
      const favAdd = await request(server, "POST", "/api/favorites", { exerciseId }, token);
      assert("POST /api/favorites", favAdd.status === 201 || favAdd.status === 200);

      const favStatus = await request(server, "GET", `/api/favorites/${exerciseId}/status`, undefined, token);
      assert(`GET /api/favorites/${exerciseId}/status`, favStatus.status === 200 && favStatus.data?.isFavorite === true);

      const favsList = await request(server, "GET", "/api/favorites", undefined, token);
      assert("GET /api/favorites", favsList.status === 200 && Array.isArray(favsList.data) && favsList.data.length > 0);
    }

    // 8. Rutinas / Entrenamientos
    const startSession = await request(server, "POST", "/api/workouts/sessions", undefined, token);
    assert("POST /api/workouts/sessions", startSession.status === 201 && !!startSession.data?.id);

    const dashboard = await request(server, "GET", "/api/workouts/dashboard", undefined, token);
    assert("GET /api/workouts/dashboard", dashboard.status === 200 && typeof dashboard.data?.currentStreakDays === "number");

    // 9. Nueva función con todos los datos
    const overview = await request(server, "GET", "/api/resumen-general");
    assert(
      "GET /api/resumen-general (Todos los datos)",
      overview.status === 200 &&
        overview.data?.success === true &&
        !!overview.data?.data?.usuario &&
        !!overview.data?.data?.rutinaSugeridaHoy &&
        overview.data?.data?.rutinaSugeridaHoy?.ejercicios?.length > 0
    );

    console.log(`\n========================================`);
    console.log(`Resultados: ${testsPassed} de ${totalTests} pruebas pasaron con éxito.`);
    console.log(`========================================\n`);

    if (testsPassed !== totalTests) {
      process.exitCode = 1;
    }
  } finally {
    server.close();
  }
}

run().catch((err) => {
  console.error("Error ejecutando pruebas:", err);
  process.exit(1);
});
