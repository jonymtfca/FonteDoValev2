// ============================================================================
// EMENTA
// A ementa em produção é editada na página /admin e guardada no Cloudflare KV.
// Este ficheiro tem os dados iniciais: o site usa-os enquanto a ementa guardada
// não chega (ou se ainda não houver nenhuma guardada), e define o formato e a
// validação, partilhados pelo site, pela página /admin e pelo Worker.
// ============================================================================

export interface Dish {
  pt: string;
  en?: string;
  price: string;
  dpt?: string;
  den?: string;
  star?: boolean;
}

export interface Section {
  id: string;
  pt: string;
  en?: string;
  dishes: Dish[];
}

export interface MenuData {
  sections: Section[];
}

const d = (pt: string, en: string, price: string, dpt?: string, den?: string, star?: boolean): Dish => {
  const dish: Dish = { pt, en, price };
  if (dpt) dish.dpt = dpt;
  if (den) dish.den = den;
  if (star) dish.star = true;
  return dish;
};

export const DEFAULT_MENU: MenuData = {
  sections: [
  {
    id: "starters", pt: "Entradas", en: "Starters",
    dishes: [
      d("Pão", "Bread", "2,20"),
      d("Azeitonas", "Olives", "1,80"),
      d("Gambas (300G)", "Prawns (300g)", "16,80", "Fritas ou Cozidas", "Fried or boiled"),
      d("Manteiga", "Butter", "1,00"),
      d("Paté", "Pâté", "3,50", "Atum | Frango | Delícias do Mar", "Tuna | Chicken | Seafood delight"),
      d("Paté Sardinha", "Sardine Pâté", "1,00"),
      d("Sopa", "Soup", "2,20"),
      d("Presunto", "Cured Ham", "6,80"),
      d("Bruschetta de Salmão Fumado", "Smoked Salmon Bruschetta", "9,80"),
      d("Bruschetta de Brie", "Brie Bruschetta", "6,50", "Com mel e nozes", "With honey and walnuts"),
      d("Saladinha de Polvo", "Octopus Salad", "7,80"),
      d("Croquetes de Espinafres", "Spinach Croquettes", "5,80"),
      d("Queijo Curado", "Cured Cheese", "5,80"),
      d("Queijo Fresco", "Fresh Cheese", "6,80", "Com tomate e molho pesto", "With tomato and pesto sauce"),
    ],
  },
  {
    id: "meat", pt: "Carnes", en: "Meat",
    dishes: [
      d("Frango no Churrasco", "Barbecue Chicken", "12,90", "Salada e batatas fritas", "Salad and fries"),
      d("Bifinhos de Frango Grelhados", "Grilled Chicken Steaks", "13,90", "Batata doce assada e legumes salteados", "Roasted sweet potato and sautéed vegetables"),
      d("Medalhões de Porco", "Pork Medallions", "14,90", "Batata rústica, chalotas, cogumelos e espargos", "Rustic potatoes, shallots, mushrooms and asparagus"),
      d("Bitoque de Vaca Grelhado", "Grilled Beef Bitoque", "15,90", "Salada, ovo frito e batatas fritas", "Salad, fried egg and fries"),
      d("Bifinhos de Vitela", "Veal Steaks", "15,90", "Batata rústica, chalotas, cogumelos e espargos", "Rustic potatoes, shallots, mushrooms and asparagus"),
      d("Secretos de Porco Preto Ibérico", "Iberian Black Pork Secretos", "16,90", "Batatas fritas e legumes salteados", "Fries and sautéed vegetables"),
      d("Bife à Casa", "House Steak", "17,90", "Batata murro, azeite, salsa e alho", "Smashed potatoes, olive oil, parsley and garlic"),
      d("Lombinho de Javali", "Wild Boar Loin", "19,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
      d("Picanha", "Picanha", "19,90", "Arroz, feijão preto e batatas fritas", "Rice, black beans and fries"),
    ],
  },
  {
    id: "fish", pt: "Peixe", en: "Fish",
    dishes: [
      d("Salmão Grelhado", "Grilled Salmon", "18,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
      d("Dourada Grelhada", "Grilled Sea Bream", "18,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
      d("Robalo Grelhado", "Grilled Sea Bass", "18,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
      d("Lombo de Bacalhau à Lagareiro", "Cod Loin à Lagareiro", "20,90", "Batata murro e brócolos salteados", "Smashed potatoes and sautéed broccoli"),
      d("Polvo à Lagareiro", "Octopus à Lagareiro", "20,90", "Batata doce assada", "Roasted sweet potato", true),
    ],
  },
  {
    id: "burgers", pt: "Hambúrgueres", en: "Burgers",
    dishes: [
      d("Vale", "Vale", "11,50", "Mix de alfaces, tomate e queijo cheddar", "Mixed lettuce, tomato and cheddar"),
      d("Vale com Ovo", "Vale with Egg", "11,90", "Mix de alfaces, tomate, queijo cheddar e ovo", "Mixed lettuce, tomato, cheddar and egg"),
      d("Bacon", "Bacon", "12,50", "Mix de alfaces, tomate, queijo cheddar e bacon", "Mixed lettuce, tomato, cheddar and bacon"),
      d("Bacon com Ovo", "Bacon with Egg", "12,90", "Mix de alfaces, tomate, queijo cheddar, bacon e ovo", "Mixed lettuce, tomato, cheddar, bacon and egg"),
      d("Brie", "Brie", "13,50", "Mix de alfaces, tomate, cebola confitada e brie", "Mixed lettuce, tomato, caramelised onion and brie"),
      d("Brie com Ovo", "Brie with Egg", "13,90", "Mix de alfaces, tomate, cebola confitada, brie e ovo", "Mixed lettuce, tomato, caramelised onion, brie and egg"),
      d("Cogumelo Portobello", "Portobello Mushroom", "13,90", "Mix de alfaces, tomate, cebola confitada e queijo cheddar", "Mixed lettuce, tomato, caramelised onion and cheddar"),
      d("Courgette em Pão Beterraba", "Courgette in Beetroot Bun", "13,90", "Mix de alfaces, tomate, cebola confitada e queijo cheddar", "Mixed lettuce, tomato, caramelised onion and cheddar"),
      d("Tofu em Pão Beterraba", "Tofu in Beetroot Bun", "13,90", "Mix de alfaces, tomate, cebola confitada e queijo cheddar", "Mixed lettuce, tomato, caramelised onion and cheddar"),
      d("Vale Tudo", "Vale Tudo", "14,90", "Mix de alfaces, tomate, cebola confitada, queijo cheddar, ananás, presunto e ovo", "Mixed lettuce, tomato, caramelised onion, cheddar, pineapple, ham and egg"),
    ],
  },
  {
    id: "salads", pt: "Saladas", en: "Salads",
    dishes: [
      d("Salada de Frango", "Chicken Salad", "14,90", "Mix de alfaces, azeitona preta, cenoura, tomate cherry, milho, frango com molho iogurte", "Mixed lettuce, black olives, carrot, cherry tomato, corn, chicken with yoghurt dressing"),
      d("Salada de Salmão", "Salmon Salad", "15,90", "Mix de alfaces, cebola roxa, tomate cherry, queijo parmesão, nozes, salmão com molho iogurte", "Mixed lettuce, red onion, cherry tomato, parmesan, walnuts, salmon with yoghurt dressing"),
      d("Salada de Camarão", "Prawn Salad", "15,90", "Mix de alfaces, cebola roxa, tomate cherry, manga, camarões e amendoins fritos com molho mil ilhas", "Mixed lettuce, red onion, cherry tomato, mango, prawns and fried peanuts with thousand island dressing"),
    ],
  },
  {
    id: "others", pt: "Outros", en: "Others",
    dishes: [
      d("Hambúrguer no Pão", "Burger in a Bun", "8,90", "Queijo cheddar e batatas fritas", "Cheddar and fries"),
      d("Barritas de Pescada", "Hake Fish Sticks", "8,90", "Arroz e batatas fritas", "Rice and fries"),
      d("Bifinho de Frango Grelhado", "Grilled Chicken Steak", "8,90", "Arroz e batatas fritas", "Rice and fries"),
      d("Omelete Simples", "Plain Omelette", "9,90", "Salada e batatas fritas", "Salad and fries"),
      d("Omelete de Fiambre ou Queijo", "Ham or Cheese Omelette", "11,90", "Salada e batatas fritas", "Salad and fries"),
      d("Omelete de Fiambre e Queijo", "Ham and Cheese Omelette", "12,90", "Salada e batatas fritas", "Salad and fries"),
      d("Brás de Cogumelos", "Mushroom Brás", "14,90", "Cogumelos, cebola, ovo e batata palha", "Mushrooms, onion, egg and straw potatoes"),
      d("Omelete de Camarão", "Prawn Omelette", "14,90", "Salada e batatas fritas", "Salad and fries"),
      d("Arroz Frito Vegetariano Oriental", "Oriental Vegetarian Fried Rice", "14,90", "Cogumelos, cebola, brócolos, cenoura, milho, ovo batido", "Mushrooms, onion, broccoli, carrot, corn, scrambled egg"),
      d("Poke Vegan Tofu", "Vegan Tofu Poke", "14,90", "Arroz, cebola roxa, manga, abacaxi, pepino, favas de soja, cenoura com molho soja", "Rice, red onion, mango, pineapple, cucumber, edamame, carrot with soy sauce"),
      d("Strogonoff de Camarão", "Prawn Stroganoff", "16,90", "Arroz e batatas fritas", "Rice and fries"),
    ],
  },  ],
};

// ----------------------------------------------------------------------------
// Validação: aceita só o formato acima, corta espaços e limita tamanhos.
// Devolve null se os dados não forem uma ementa válida.
// ----------------------------------------------------------------------------
export const LIMITS = { sections: 30, dishes: 120, text: 120, desc: 400, price: 20 } as const;

function str(v: unknown, max: number): string | undefined {
  if (typeof v !== "string") return undefined;
  const s = v.replace(/\s+/g, " ").trim();
  return s ? s.slice(0, max) : undefined;
}

export function normalizeMenu(input: unknown): MenuData | null {
  if (!input || typeof input !== "object") return null;
  const raw = (input as { sections?: unknown }).sections;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > LIMITS.sections) return null;
  const ids = new Set<string>();
  const sections: Section[] = [];
  for (const s of raw) {
    if (!s || typeof s !== "object") return null;
    const o = s as Record<string, unknown>;
    const id = str(o.id, 40);
    const pt = str(o.pt, LIMITS.text);
    if (!id || !/^[a-z0-9-]+$/.test(id) || ids.has(id) || !pt || !Array.isArray(o.dishes)) return null;
    if (o.dishes.length > LIMITS.dishes) return null;
    ids.add(id);
    const dishes: Dish[] = [];
    for (const x of o.dishes) {
      if (!x || typeof x !== "object") return null;
      const q = x as Record<string, unknown>;
      const name = str(q.pt, LIMITS.text);
      const price = str(q.price, LIMITS.price);
      if (!name || !price) return null;
      const dish: Dish = { pt: name, price };
      const en = str(q.en, LIMITS.text);
      const dpt = str(q.dpt, LIMITS.desc);
      const den = str(q.den, LIMITS.desc);
      if (en) dish.en = en;
      if (dpt) dish.dpt = dpt;
      if (den) dish.den = den;
      if (q.star === true) dish.star = true;
      dishes.push(dish);
    }
    const sec: Section = { id, pt, dishes };
    const en = str(o.en, LIMITS.text);
    if (en) sec.en = en;
    sections.push(sec);
  }
  return { sections };
}

/** "16.8" ou "16,8" → "16,80". Outros textos ficam como estão. */
export function formatPrice(p: string): string {
  const s = p.trim().replace(/\s*€$/, "").replace(".", ",");
  const m = /^(\d+)(?:,(\d{1,2}))?$/.exec(s);
  if (!m) return s;
  return `${m[1]},${(m[2] ?? "").padEnd(2, "0")}`;
}
