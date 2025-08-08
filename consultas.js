// ======================
// Inserciones
// ======================

db.usuarios.insertMany([
  {
    nombre: "Sofía Ramírez",
    correo: "sofia.ramirez@correo.com",
    pais: "Colombia",
    generos_favoritos: ["Drama", "Comedia", "Romance"],
    historial: [
      { contenido_id: 1, fecha_visto: ISODate("2025-07-10T20:00:00Z"), progreso: 100 },
      { contenido_id: 2, fecha_visto: ISODate("2025-07-15T18:30:00Z"), progreso: 90 }
    ]
  },
  {
    nombre: "Luis Torres",
    correo: "luis.torres@correo.com",
    pais: "Argentina",
    generos_favoritos: ["Acción", "Ciencia Ficción"],
    historial: []
  }
]);

db.contenidos.insertMany([
  {
    tipo: "película",
    titulo: "El Viaje Estelar",
    duracion: 145,
    anio: 2024,
    generos: ["Ciencia Ficción", "Aventura"],
    actores: ["Mariana López", "Carlos Pérez"],
    reseñas: [
      { usuario_id: 1, puntuacion: 5, comentario: "Increíble experiencia visual" }
    ]
  },
  {
    tipo: "serie",
    titulo: "Historias de la Ciudad",
    duracion: 50,
    anio: 2023,
    generos: ["Drama", "Comedia"],
    actores: ["Ana Ruiz", "José Herrera"],
    reseñas: []
  },
  {
    tipo: "película",
    titulo: "Sombras del Pasado",
    duracion: 110,
    anio: 2020,
    generos: ["Thriller", "Suspenso"],
    actores: ["Laura Méndez", "Andrés Castillo"],
    reseñas: []
  }
]);

db.listas_reproduccion.insertOne({
  usuario_id: 1,
  nombre: "Favoritos 2025",
  fecha_creacion: new Date(),
  contenidos: [1, 3]
});

// ======================
// Consultas con find()
// ======================

db.contenidos.find({ duracion: { $gt: 120 } });

db.usuarios.find({ "historial.5": { $exists: true } });

db.contenidos.find({ generos: { $in: ["Comedia"] } });

db.contenidos.find({ titulo: { $regex: "viaje", $options: "i" } });

// ======================
// Actualizaciones
// ======================

db.contenidos.updateOne(
  { titulo: "Sombras del Pasado" },
  {
    $push: {
      reseñas: {
        usuario_id: 2,
        puntuacion: 4,
        comentario: "Muy entretenida y bien actuada"
      }
    }
  }
);

db.usuarios.updateOne(
  { correo: "luis.torres@correo.com" },
  { $set: { pais: "Chile" } }
);

// ======================
// Eliminaciones
// ======================

db.contenidos.deleteOne({ titulo: "Historias de la Ciudad" });

db.usuarios.deleteMany({ pais: "Perú" });

// ======================
// Índices
// ======================

db.contenidos.createIndex({ titulo: 1 });

db.contenidos.createIndex({ generos: 1 });

db.contenidos.getIndexes();

// ======================
// Agregaciones
// ======================

db.contenidos.aggregate([
  { $unwind: "$reseñas" },
  {
    $group: {
      _id: "$titulo",
      promedio_calificacion: { $avg: "$reseñas.puntuacion" }
    }
  }
]);

db.usuarios.aggregate([
  {
    $project: {
      nombre: 1,
      total_vistos: { $size: "$historial" }
    }
  }
]);

db.contenidos.aggregate([
  { $unwind: "$generos" },
  {
    $group: {
      _id: "$generos",
      total: { $sum: 1 }
    }
  },
  { $sort: { total: -1 } }
]);
