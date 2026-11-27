// MEDINA TECH — CATÁLOGO Y CONFIGURACIÓN
// Actualizado: 27 de noviembre de 2026
const NEGOCIO = {
  whatsapp: "525628346360",
  formularioResenas: "https://forms.gle/K4siuc9ZETxViph28"
};
const ESTADO_FISICO_POR_DEFECTO = "Rayones muy ligeros, casi imperceptibles y visibles principalmente bajo luz directa.";
const TIPOS = {
  iphone: { nombre: "iPhone", articulo: "el", plural: false },
  airpods: { nombre: "AirPods", articulo: "los", plural: true },
  macbook: { nombre: "MacBook", articulo: "la", plural: false }
};
const PRODUCTOS = [
  { id: 2, tipo: "iphone", nombre: "iPhone Air", almacenamiento: "256 GB", bateria: 97, color: "Blanco / Plata", precio: 14999, estadoFisico: "Seminuevo. Incluye caja. Consulta detalles del estado físico por WhatsApp.", disponibilidad: "Disponible", imagenes: ["images/iphone-air.jpg"], fotoDeReferencia: true },
  { id: 7, tipo: "iphone", nombre: "iPhone 17", almacenamiento: "256 GB", bateria: 92, color: "Lavanda", precio: 14499, estadoFisico: "Seminuevo. Incluye caja. Consulta detalles del estado físico por WhatsApp.", disponibilidad: "Disponible", imagenes: ["images/iphone-17.jpg"], fotoDeReferencia: true },
  { id: 15, tipo: "macbook", nombre: "MacBook Neo 13 pulgadas", almacenamiento: "512 GB", bateria: 100, color: "Amarillo", precio: 12699, estadoFisico: "Seminueva. Incluye caja. Consulta detalles del estado físico por WhatsApp.", disponibilidad: "Disponible", imagenes: ["images/macbook-neo-amarilla.webp"], fotoDeReferencia: true },
  { id: 16, tipo: "iphone", nombre: "iPhone 17 Pro", almacenamiento: "256 GB", bateria: 100, color: "Naranja", precio: 18499, estadoFisico: "Seminuevo. Incluye caja. Consulta detalles del estado físico por WhatsApp.", disponibilidad: "Disponible", imagenes: ["images/iphone-17-pro.jpg"], fotoDeReferencia: true },
  { id: 17, tipo: "iphone", nombre: "iPhone 17 Pro Max", almacenamiento: "256 GB", bateria: 100, color: "Azul", precio: 22399, estadoFisico: "Seminuevo. Incluye caja. Consulta detalles del estado físico por WhatsApp.", disponibilidad: "Disponible", imagenes: ["medina-17-pro-max-new.jpg"], fotoDeReferencia: true }
];
// Agrega aquí únicamente reseñas reales autorizadas.
const RESENAS = [];
