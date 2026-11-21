# Resumen General (`/api/resumen-general`)

Endpoint diseñado para alimentar la pantalla principal (Dashboard o Home) del frontend con todos los datos necesarios en una sola llamada optimizada.

---

### GET /api/resumen-general

**Rutas alternativas:** `GET /api/datos-completos`  
**Autenticación:** No requiere (público / optimizado para visualización rápida en desarrollo y producción).

Devuelve los datos completos del gimnasio: perfil de usuario, métricas del mes, rutina sugerida con ejercicios, historial de sesiones recientes, progreso semanal y consejos motivacionales.

**Headers:**
```
Content-Type: application/json
```

**Respuesta exitosa (200 OK):**

```json
{
  "success": true,
  "message": "Resumen general obtenido correctamente",
  "data": {
    "usuario": {
      "id": "usr_demo_101",
      "nombre": "Carlos Méndez",
      "email": "carlos.gym@example.com",
      "nivel": "Intermedio Avanzado",
      "meta": "Ganancia de Masa Muscular y Fuerza",
      "unidadPreferida": "kg",
      "avatarUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
      "diasEntrenando": 124,
      "rachaActualDias": 5
    },
    "metricasClave": {
      "totalEntrenamientosMes": 16,
      "minutosEntrenadosMes": 920,
      "pesoLevantadoKg": 14850,
      "caloriasQuemadasEstimadas": 7400,
      "porcentajeMetaSemanal": 80,
      "entrenamientosEstaSemana": 4,
      "metaSemanal": 5
    },
    "rutinaSugeridaHoy": {
      "id": "rutina_hoy_01",
      "titulo": "Torso Superior: Pecho, Espalda y Hombros",
      "duracionEstimada": "50 min",
      "dificultad": "Intermedio",
      "grupoMuscular": "Pecho / Espalda / Hombros",
      "totalEjercicios": 5,
      "ejercicios": [
        {
          "id": "ej_01",
          "nombre": "Press de Banca con Barra",
          "nombreEn": "Barbell Bench Press",
          "series": 4,
          "repeticiones": "8-10",
          "pesoRecomendadoKg": 60,
          "descansoSegundos": 90,
          "icono": "barbell"
        }
      ]
    },
    "historialReciente": [
      {
        "id": "sess_01",
        "nombre": "Pierna Completa & Core",
        "fecha": "Ayer",
        "duracionMinutos": 55,
        "seriesCompletadas": 16,
        "volumenTotalKg": 4200
      }
    ],
    "progresoSemanal": [
      { "dia": "Lunes", "letra": "L", "completado": true, "minutos": 50 },
      { "dia": "Martes", "letra": "M", "completado": true, "minutos": 55 }
    ],
    "consejosYMotivacion": {
      "fraseMotivacional": "La constancia no es no fallar nunca, sino volver a levantarte cada vez que caes.",
      "tipNutricion": "Consumir suficiente agua y al menos 1.8g de proteína por kilo corporal acelerará tu ganancia muscular.",
      "metaAguaLitros": 3.0,
      "vasosConsumidos": 7
    },
    "infoServidor": {
      "estado": "online",
      "version": "1.0.0",
      "timestamp": "2026-11-19T21:00:00.000Z",
      "origenDatos": "base_de_datos"
    }
  }
}
```
