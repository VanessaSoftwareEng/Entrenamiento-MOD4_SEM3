# 📺 Caso de Estudio – StreamHub  
**Gestión de Contenido con MongoDB (NoSQL)**  

---

## 📌 Descripción  
Este proyecto es el resultado del **Módulo 4 – Semana 3**, donde se modeló y desarrolló una solución NoSQL para la plataforma ficticia **StreamHub**, con el objetivo de optimizar la gestión de usuarios, contenidos y listas de reproducción, permitiendo consultas rápidas, actualizaciones eficientes y generación de reportes mediante agregaciones.

---

## 🎯 Objetivo  
Implementar una base de datos **NoSQL orientada a documentos** que:  
- Administre usuarios, contenidos audiovisuales y listas de reproducción.  
- Permita consultas personalizadas y operaciones CRUD.  
- Genere métricas como promedio de calificaciones y géneros más populares.  

---

## 📂 Estructura del Proyecto  
```CasoStreamHub/
│── usuarios.json # Datos de usuarios con historial de visualización
│── contenidos.json # Películas y series con reseñas
│── listas_reproduccion.json # Listas creadas por los usuarios
│── consultas.js # Operaciones CRUD, índices y agregaciones
│── README.md # Descripción del proyecto
```

---

## 🗄️ Colecciones y Campos  

### **usuarios**
- `_id` (int) – Identificador único  
- `nombre` (string)  
- `correo` (string)  
- `pais` (string)  
- `generos_favoritos` (array de strings)  
- `historial` (array de objetos):
  - `contenido_id` (int)
  - `fecha_visto` (ISODate)
  - `progreso` (int, porcentaje)  

### **contenidos**
- `_id` (int)  
- `tipo` (string) – película o serie  
- `titulo` (string)  
- `duracion` (int, minutos)  
- `anio` (int)  
- `generos` (array de strings)  
- `actores` (array de strings)  
- `reseñas` (array de objetos):
  - `usuario_id` (int)
  - `puntuacion` (int, 1-5)
  - `comentario` (string)  

### **listas_reproduccion**
- `_id` (int)  
- `usuario_id` (int)  
- `nombre` (string)  
- `fecha_creacion` (ISODate)  
- `contenidos` (array de int, IDs de contenidos)  

---

## ⚙️ Operaciones Incluidas en `consultas.js`  

1. **Inserciones** (`insertMany`, `insertOne`)  
   - Usuarios con historial.
   - Contenidos con y sin reseñas.
   - Listas de reproducción vinculadas a usuarios.

2. **Consultas (`find`)**  
   - Películas con más de 120 minutos de duración.  
   - Usuarios con más de 5 contenidos vistos.  
   - Contenidos filtrados por género.  
   - Búsqueda de títulos por coincidencia parcial (`$regex`).  

3. **Actualizaciones (`updateOne`)**  
   - Agregar reseñas a un contenido.  
   - Modificar país de un usuario.  

4. **Eliminaciones (`deleteOne`, `deleteMany`)**  
   - Eliminar un contenido específico.  
   - Eliminar usuarios de un país.  

5. **Índices (`createIndex`, `getIndexes`)**  
   - Índice por título.  
   - Índice por género.  

6. **Agregaciones (`aggregate`)**  
   - Promedio de calificación por contenido.  
   - Número total de contenidos vistos por usuario.  
   - Géneros más populares.  

---

## 🚀 Ejecución (opcional si se tuviera MongoDB instalado)  

### **Importar datos**
```bash
mongoimport --db streamhub --collection usuarios --file usuarios.json --jsonArray
mongoimport --db streamhub --collection contenidos --file contenidos.json --jsonArray
mongoimport --db streamhub --collection listas_reproduccion --file listas_reproduccion.json --jsonArray
```

---

## Autor
**Vanessa Gomez**