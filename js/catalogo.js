/* ==========================================================
   CATÁLOGO DE BELLA MÍA

   Para añadir fotos:
   1. Copia la foto en img/productos/  (por ejemplo img/productos/bolso-bandolera.jpg)
   2. Escribe su nombre en "fotos" del producto: fotos: ['bolso-bandolera.jpg']
   La primera foto es la que sale en la tienda.

   Para la foto de una sección, ponla en img/categorias/ y
   escribe su nombre en "foto" de la categoría.

   "precio" es opcional: si se deja en null sale "Consultar precio".
   ========================================================== */

window.CATEGORIAS = [
    { id: 'camisetas', nombre: 'Camisetas', grupo: 'Ropa', texto: 'Básicas y estampadas para cada día', tono: '#efe3dc', foto: '' },
    { id: 'jersey', nombre: 'Jerséis', grupo: 'Ropa', texto: 'Punto suave para los días frescos', tono: '#e6dfd3', foto: '' },
    { id: 'sudaderas', nombre: 'Sudaderas', grupo: 'Ropa', texto: 'Cómodas, con y sin capucha', tono: '#dfe3dc', foto: '' },
    { id: 'chaquetas', nombre: 'Chaquetas', grupo: 'Ropa', texto: 'Abrigo y estilo para salir', tono: '#e3dcd6', foto: '' },
    { id: 'pantalones', nombre: 'Pantalones', grupo: 'Ropa', texto: 'Vaqueros, rectos y anchos', tono: '#dde2e6', foto: '' },
    { id: 'conjunto', nombre: 'Conjuntos', grupo: 'Ropa', texto: 'Looks completos, ya combinados', tono: '#efe0e3', foto: '' },
    { id: 'deporte', nombre: 'Deporte', grupo: 'Ropa', texto: 'Mallas, tops y chándal', tono: '#dce5e1', foto: '' },
    { id: 'pijamas', nombre: 'Pijamas', grupo: 'Ropa', texto: 'Para estar en casa a gusto', tono: '#e9e2ee', foto: '' },
    { id: 'ropa-interior', nombre: 'Ropa interior', grupo: 'Ropa', texto: 'Lencería y básicos', tono: '#f0e1e1', foto: '' },
    { id: 'calzado', nombre: 'Calzado', grupo: 'Complementos', texto: 'Zapatillas, botas y sandalias', tono: '#e5ddd3', foto: '' },
    { id: 'bolsos-y-monederos', nombre: 'Bolsos y monederos', grupo: 'Complementos', texto: 'Para llevarlo todo contigo', tono: '#eadfd2', foto: '' },
    { id: 'accesorios', nombre: 'Accesorios', grupo: 'Complementos', texto: 'Pañuelos, gorros, cinturones', tono: '#e2e0d8', foto: '' },
    { id: 'bisuteria', nombre: 'Bisutería', grupo: 'Complementos', texto: 'Pendientes, collares y pulseras', tono: '#efe6d6', foto: '' },
    { id: 'beauty', nombre: 'Beauty', grupo: 'Belleza y hogar', texto: 'Cuidado y maquillaje', tono: '#f1e2e6', foto: '' },
    { id: 'perfume', nombre: 'Perfumes', grupo: 'Belleza y hogar', texto: 'Fragancias para regalar o regalarte', tono: '#e8e1ea', foto: '' },
    { id: 'hogar', nombre: 'Hogar', grupo: 'Belleza y hogar', texto: 'Detalles bonitos para casa', tono: '#e1e4da', foto: '' }
];

// Productos reales con foto. Para añadir uno, copia una línea y cambia los datos.
window.PRODUCTOS = [
    {id: 'colorete-blush', nombre: 'Colorete blush', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['colorete-blush.webp']},
    {id: 'brillo-de-labios-leticia-well', nombre: 'Brillo de labios Leticia Well', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['brillo-de-labios-leticia-well.webp']},
    {id: 'bruma-fijadora-mini', nombre: 'Bruma fijadora mini', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['bruma-fijadora-mini.webp']},
    {id: 'colorete-en-forma-de-rosa', nombre: 'Colorete en forma de rosa', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['colorete-en-forma-de-rosa.webp'], nuevo: true},
    {id: 'desodorante-roll-on', nombre: 'Desodorante roll-on', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['desodorante-roll-on.webp']},
    {id: 'mascarilla-facial', nombre: 'Mascarilla facial', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['mascarilla-facial.webp']},
    {id: 'pintalabios-de-karite', nombre: 'Pintalabios de karité', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['pintalabios-de-karite.webp']},
    {id: 'set-la-bloome', nombre: 'Set La Bloome', categoria: 'beauty', texto: 'Para cuidarte y verte guapa cada día.', precio: null, tallas: [], colores: [], fotos: ['set-la-bloome.webp'], nuevo: true},
    {id: 'estuche-de-maquillaje', nombre: 'Estuche de maquillaje', categoria: 'bolsos-y-monederos', texto: 'Práctico para llevar tus cosas siempre ordenadas.', precio: null, tallas: [], colores: [], fotos: ['estuche-de-maquillaje.webp'], nuevo: true},
    {id: 'camiseta-de-rayas', nombre: 'Camiseta de rayas', categoria: 'camisetas', texto: 'Cómoda y bonita para el día a día. Pregúntanos por tallas y colores.', precio: null, tallas: ['S','M','L','XL'], colores: [], fotos: ['camiseta-de-rayas.webp'], nuevo: true},
    {id: 'camiseta-de-pico', nombre: 'Camiseta de pico', categoria: 'camisetas', texto: 'Cómoda y bonita para el día a día. Pregúntanos por tallas y colores.', precio: null, tallas: ['S','M','L','XL'], colores: [], fotos: ['camiseta-de-pico.webp'], nuevo: true},
    {id: 'bruma-corporal-lavanda', nombre: 'Bruma corporal lavanda', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['bruma-corporal-lavanda.webp'], nuevo: true},
    {id: 'bruma-corporal-sol', nombre: 'Bruma corporal Sol', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['bruma-corporal-sol.webp']},
    {id: 'coleccion-perfumes-yani', nombre: 'Colección perfumes Yani', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['coleccion-perfumes-yani.webp']},
    {id: 'perfume-baby', nombre: 'Perfume Baby', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-baby.webp']},
    {id: 'perfume-black', nombre: 'Perfume Black', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-black.webp']},
    {id: 'perfume-crazy-pink', nombre: 'Perfume Crazy Pink', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-crazy-pink.webp']},
    {id: 'perfume-cuore', nombre: 'Perfume Cuore', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-cuore.webp'], nuevo: true},
    {id: 'perfume-dark-santal', nombre: 'Perfume Dark Santal', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-dark-santal.webp']},
    {id: 'perfume-fanzy', nombre: 'Perfume Fanzy', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-fanzy.webp']},
    {id: 'perfume-femme', nombre: 'Perfume Femme', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-femme.webp']},
    {id: 'perfume-green-erba', nombre: 'Perfume Green Erba', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-green-erba.webp']},
    {id: 'perfume-laya', nombre: 'Perfume Laya', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-laya.webp']},
    {id: 'perfume-malak', nombre: 'Perfume Malak', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-malak.webp']},
    {id: 'perfume-olampe', nombre: 'Perfume Olampe', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-olampe.webp']},
    {id: 'perfume-olli', nombre: 'Perfume Olli', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-olli.webp']},
    {id: 'perfume-osito', nombre: 'Perfume Osito', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-osito.webp']},
    {id: 'perfume-pink-butterfly', nombre: 'Perfume Pink Butterfly', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-pink-butterfly.webp']},
    {id: 'perfume-pistacho', nombre: 'Perfume Pistacho', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-pistacho.webp'], nuevo: true},
    {id: 'perfume-sentencia', nombre: 'Perfume Sentencia', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-sentencia.webp']},
    {id: 'perfume-tobaco-vainilla', nombre: 'Perfume Tobaco Vainilla', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-tobaco-vainilla.webp']},
    {id: 'perfume-toscana-blanc', nombre: 'Perfume Toscana Blanc', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-toscana-blanc.webp']},
    {id: 'perfume-trillion', nombre: 'Perfume Trillion', categoria: 'perfume', texto: 'Fragancia para regalar o regalarte. Pregúntanos por el olor.', precio: null, tallas: [], colores: [], fotos: ['perfume-trillion.webp']}
];
