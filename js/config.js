// Edita aquí el número de WhatsApp y los platos del menú.
const PAGE_CONFIG = {
  nombre: "Pasen Pues",
  whatsapp: "573128409754" // indicativo de país + número, sin + ni espacios
};

// c = categoría (almuerzos | sopas), p = precio, o = precio anterior
const MENU = [
  {
    "n": "Ajiaco",
    "c": "sopas",
    "p": 25000,
    "o": 28000,
    "s": "Ajiaco tradicional",
    "d": "El clásico de la gastronomía colombiana: tres tipos de papa, tierno pollo desmechado, mazorca y el toque inigualable de las guascas frescas. Con crema de leche, arroz, aguacate y plátano maduro.",
    "i": "img/ajiaco.jpg"
  },
  {
    "n": "Menú casero",
    "c": "almuerzos",
    "p": 20000,
    "o": 22000,
    "s": "Res, cerdo, pechuga o chicharrón",
    "d": "Delicioso menú casero con el típico sabor tradicional. Elige tu proteína.",
    "i": "img/menu-casero.jpg"
  },
  {
    "n": "Caldo de costilla",
    "c": "sopas",
    "p": 25000,
    "o": 28000,
    "s": "Costilla de res suave",
    "d": "Reconfortante y lleno de sabor, perfecto para empezar el día o recargar energías después de una fiesta. Con arroz, aguacate y plátano maduro.",
    "i": "img/caldo-de-costilla.jpg"
  },
  {
    "n": "Sancocho bifásico res/cerdo",
    "c": "sopas",
    "p": 25000,
    "o": 28000,
    "s": "Sancocho bifásico tradicional",
    "d": "Suave costilla de res y sabroso espinazo de cerdo, cocinados a fuego lento con yuca, plátano, papa y un sustancioso caldo concentrado. Con arroz, aguacate y plátano maduro.",
    "i": "img/sancocho-res-cerdo.jpg"
  },
  {
    "n": "Sancocho de pescado",
    "c": "sopas",
    "p": 25000,
    "o": 28000,
    "s": "Sancocho de pescado (bagre)",
    "d": "Jugosas rodajas de bagre en un caldo concentrado y lleno de sustancia, con yuca, plátano y papa. Con arroz, aguacate y plátano maduro.",
    "i": "img/sancocho-pescado.jpg"
  },
  {
    "n": "Cazuela de frijol",
    "c": "almuerzos",
    "p": 20000,
    "o": 22000,
    "s": "Frijoles seleccionados",
    "d": "Cazuela de frijoles seleccionados con auténtico sabor de hogar.",
    "i": "img/cazuela-frijol.jpg"
  }
];
