import type { Cat } from "./data/menu";

export type Lang = "pt" | "en";
export type OpenKind = "open" | "closedToday" | "closedMonday";

const pt = {
  htmlLang: "pt-PT",
  docTitle: "Restaurante Fonte do Vale · Aljezur",
  nav: {
    about: "Sobre", menu: "Ementa", gallery: "Galeria", contact: "Contacto", book: "Reservar", call: "Ligar",
    open: "Abrir menu", close: "Fechar menu", home: "Fonte do Vale, início", language: "Idioma",
  },
  hero: { tagline: "O teu restaurante em Aljezur.", book: "Reservar mesa", menu: "Ver ementa" },
  status: {
    open: "Aberto agora, fecha às 00:00",
    closedToday: "Fechado, abre hoje às 10:00",
    closedMonday: "Fechado à segunda-feira, abre amanhã às 10:00",
  } satisfies Record<OpenKind, string>,
  strip: { days: "Terça a Domingo", closedMon: "Fechado à segunda-feira", directions: "Como chegar" },
  about: {
    title: "Sabores autênticos de Aljezur",
    lead: "Situado no coração de Aljezur, Algarve, o nosso restaurante oferece uma experiência gastronómica inesquecível, onde os ingredientes locais mais frescos se encontram com a cozinha tradicional portuguesa.",
    points: ["Ingredientes frescos e de origem local", "Cozinha tradicional portuguesa", "Uma experiência gastronómica única"],
    p1: "Rodeado pela beleza natural da costa sul, proporcionamos o cenário perfeito tanto para refeições casuais como para ocasiões especiais. Quer estejas a desfrutar do nosso famoso polvo ou a deliciar-te com uma rica sobremesa de amêndoa, cada garfada é preparada com cuidado e atenção aos detalhes. Os nossos chefs orgulham-se de usar apenas os ingredientes da mais alta qualidade, provenientes de agricultores e pescadores locais, para te trazer o melhor que o Algarve tem para oferecer.",
    p2: "Na Fonte do Vale, acreditamos na alegria de reunir à mesa, saborear ingredientes frescos e locais, e criar memórias a cada refeição. Junta-te a nós e deixa que os sabores contem a sua história. Mal podemos esperar para te servir!",
    photoAlt: "Parede de paletes pintada com o logótipo do restaurante",
  },
  menu: {
    title: "Ementa",
    intro: "Confere a nossa saborosa ementa.",
    rail: "Categorias da ementa",
    famous: "Famoso",
    cats: { starters: "Entradas", meat: "Carnes", fish: "Peixe", burgers: "Hambúrgueres", salads: "Saladas", others: "Outros" } satisfies Record<Cat, string>,
  },
  gallery: {
    title: "Galeria",
    intro: "Algumas fotos do nosso restaurante.",
    view: "Ampliar foto", close: "Fechar", prev: "Foto anterior", next: "Foto seguinte",
    count: (i: number, n: number) => `${i} de ${n}`,
  },
  reserve: {
    title: "Reserva uma mesa",
    intro: "Preenche o pedido e entramos em contacto para confirmar.",
    note: "Nota: o pedido de reserva não fica automaticamente confirmado. Está sujeito a confirmação por parte do restaurante, que entrará em contacto contigo brevemente.",
    callInstead: "Preferes ligar?",
    name: "Nome", email: "Email", phone: "Telefone", date: "Data", time: "Hora", people: "Pessoas", place: "Lugar",
    interior: "Interior", terrace: "Esplanada",
    notes: "Notas", notesHint: "Alergias, cadeirinha de bebé…",
    submit: "Pedir reserva", sending: "A enviar…",
    less: "Menos uma pessoa", more: "Mais uma pessoa",
    closedMon: "Fechamos à segunda-feira. Escolhe outro dia.",
    doneTitle: "Pedido enviado",
    doneBody: "Vamos confirmar a tua reserva por telefone ou email.",
    again: "Fazer outro pedido",
    people_n: (n: number) => (n === 1 ? "1 pessoa" : `${n} pessoas`),
  },
  errors: {
    send: "Não foi possível enviar. Tenta de novo ou liga para {phone}.",
    captcha: "Confirma que não és um robô antes de enviar.",
    config: "Falta configurar o Web3Forms (VITE_WEB3FORMS_KEY). Vê o README.",
  },
  contact: {
    title: "Contacto",
    intro: "Entra em contacto connosco.",
    address: "Morada", hours: "Horário", phone: "Telefone", email: "Email",
    monday: "Segunda", tueSun: "Terça a Domingo", closed: "Fechado",
    name: "Nome", subject: "Assunto", message: "Mensagem", send: "Enviar mensagem",
    doneTitle: "Mensagem enviada", doneBody: "Obrigado! Respondemos assim que possível.", again: "Enviar outra mensagem",
    map: { show: "Ver mapa", note: "O mapa é carregado a partir do Google Maps.", title: "Mapa com a localização do restaurante" },
  },
  footer: { complaints: "Livro de Reclamações", rights: "Todos os direitos reservados", follow: "Segue-nos" },
};

export type Dict = typeof pt;

const en: Dict = {
  htmlLang: "en",
  docTitle: "Fonte do Vale Restaurant · Aljezur",
  nav: {
    about: "About", menu: "Menu", gallery: "Gallery", contact: "Contact", book: "Book", call: "Call",
    open: "Open menu", close: "Close menu", home: "Fonte do Vale, home", language: "Language",
  },
  hero: { tagline: "Your restaurant in Aljezur.", book: "Book a table", menu: "See the menu" },
  status: {
    open: "Open now, closes at midnight",
    closedToday: "Closed, opens today at 10:00",
    closedMonday: "Closed on Mondays, opens tomorrow at 10:00",
  },
  strip: { days: "Tuesday to Sunday", closedMon: "Closed on Mondays", directions: "Get directions" },
  about: {
    title: "Authentic flavors of Aljezur",
    lead: "Nestled in the heart of Aljezur, Algarve, our restaurant offers an unforgettable dining experience where the freshest local ingredients meet traditional Portuguese cuisine.",
    points: ["Fresh, locally sourced ingredients", "Traditional Portuguese cuisine", "A dining experience like no other"],
    p1: "Surrounded by the natural beauty of the southern coast, we provide a perfect setting for both casual meals and special occasions. Whether you're enjoying our famous octopus or indulging in a rich almond dessert, every bite is crafted with care and attention to detail. Our chefs take pride in using only the highest quality ingredients, sourced from local farmers and fishermen, to bring you the best the Algarve has to offer.",
    p2: "At Fonte do Vale, we believe in the joy of gathering around the table, savoring fresh, locally sourced ingredients, and creating memories with every bite. Join us and let the flavors tell their story. We can't wait to serve you!",
    photoAlt: "Pallet wall painted with the restaurant's logo",
  },
  menu: {
    title: "Menu",
    intro: "Check out our tasty menu.",
    rail: "Menu categories",
    famous: "Famous",
    cats: { starters: "Starters", meat: "Meat", fish: "Fish", burgers: "Burgers", salads: "Salads", others: "Others" },
  },
  gallery: {
    title: "Gallery",
    intro: "Some photos of our restaurant.",
    view: "Enlarge photo", close: "Close", prev: "Previous photo", next: "Next photo",
    count: (i, n) => `${i} of ${n}`,
  },
  reserve: {
    title: "Book a table",
    intro: "Send your request and we'll get in touch to confirm.",
    note: "Note: your booking request is not automatically confirmed. It is subject to confirmation by the restaurant, who will contact you shortly.",
    callInstead: "Prefer to call?",
    name: "Name", email: "Email", phone: "Phone", date: "Date", time: "Time", people: "Guests", place: "Seating",
    interior: "Indoor", terrace: "Terrace",
    notes: "Notes", notesHint: "Allergies, baby seat…",
    submit: "Request booking", sending: "Sending…",
    less: "One guest less", more: "One guest more",
    closedMon: "We're closed on Mondays. Please pick another day.",
    doneTitle: "Request sent",
    doneBody: "We'll confirm your booking by phone or email.",
    again: "Make another request",
    people_n: (n) => (n === 1 ? "1 guest" : `${n} guests`),
  },
  errors: {
    send: "We couldn't send your message. Try again or call {phone}.",
    captcha: "Please confirm you are not a robot before sending.",
    config: "Web3Forms is not configured (VITE_WEB3FORMS_KEY). See the README.",
  },
  contact: {
    title: "Contact",
    intro: "Get in touch with us.",
    address: "Address", hours: "Opening hours", phone: "Phone", email: "Email",
    monday: "Monday", tueSun: "Tuesday to Sunday", closed: "Closed",
    name: "Name", subject: "Subject", message: "Message", send: "Send message",
    doneTitle: "Message sent", doneBody: "Thank you! We'll reply as soon as we can.", again: "Send another message",
    map: { show: "Show map", note: "The map is loaded from Google Maps.", title: "Map showing the restaurant's location" },
  },
  footer: { complaints: "Complaints book", rights: "All rights reserved", follow: "Follow us" },
};

export const DICT: Record<Lang, Dict> = { pt, en };
