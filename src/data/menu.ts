// ============================================================================
// EMENTA — para alterar preços ou pratos, edita este ficheiro e faz deploy.
// cat: starters | meat | fish | burgers | salads | others
// O último argumento (true) marca o prato como "Famoso".
// ============================================================================
export type Cat = "starters" | "meat" | "fish" | "burgers" | "salads" | "others";
export interface Dish { pt: string; en: string; price: string; dpt?: string; den?: string; cat: Cat; star?: boolean }

const d = (cat: Cat, pt: string, en: string, price: string, dpt?: string, den?: string, star?: boolean): Dish => ({ cat, pt, en, price, dpt, den, star });

export const MENU: Dish[] = [
  // Entradas
  d("starters", "Pão", "Bread", "2,20"),
  d("starters", "Azeitonas", "Olives", "1,80"),
  d("starters", "Gambas (300G)", "Prawns (300g)", "16,80", "Fritas ou Cozidas", "Fried or boiled"),
  d("starters", "Manteiga", "Butter", "1,00"),
  d("starters", "Paté", "Pâté", "3,50", "Atum | Frango | Delícias do Mar", "Tuna | Chicken | Seafood delight"),
  d("starters", "Paté Sardinha", "Sardine Pâté", "1,00"),
  d("starters", "Sopa", "Soup", "2,20"),
  d("starters", "Presunto", "Cured Ham", "6,80"),
  d("starters", "Bruschetta de Salmão Fumado", "Smoked Salmon Bruschetta", "9,80"),
  d("starters", "Bruschetta de Brie", "Brie Bruschetta", "6,50", "Com mel e nozes", "With honey and walnuts"),
  d("starters", "Saladinha de Polvo", "Octopus Salad", "7,80"),
  d("starters", "Croquetes de Espinafres", "Spinach Croquettes", "5,80"),
  d("starters", "Queijo Curado", "Cured Cheese", "5,80"),
  d("starters", "Queijo Fresco", "Fresh Cheese", "6,80", "Com tomate e molho pesto", "With tomato and pesto sauce"),
  // Carnes
  d("meat", "Frango no Churrasco", "Barbecue Chicken", "12,90", "Salada e batatas fritas", "Salad and fries"),
  d("meat", "Bifinhos de Frango Grelhados", "Grilled Chicken Steaks", "13,90", "Batata doce assada e legumes salteados", "Roasted sweet potato and sautéed vegetables"),
  d("meat", "Medalhões de Porco", "Pork Medallions", "14,90", "Batata rústica, chalotas, cogumelos e espargos", "Rustic potatoes, shallots, mushrooms and asparagus"),
  d("meat", "Bitoque de Vaca Grelhado", "Grilled Beef Bitoque", "15,90", "Salada, ovo frito e batatas fritas", "Salad, fried egg and fries"),
  d("meat", "Bifinhos de Vitela", "Veal Steaks", "15,90", "Batata rústica, chalotas, cogumelos e espargos", "Rustic potatoes, shallots, mushrooms and asparagus"),
  d("meat", "Secretos de Porco Preto Ibérico", "Iberian Black Pork Secretos", "16,90", "Batatas fritas e legumes salteados", "Fries and sautéed vegetables"),
  d("meat", "Bife à Casa", "House Steak", "17,90", "Batata à murro, azeite, salsa e alho", "Smashed potatoes, olive oil, parsley and garlic"),
  d("meat", "Lombinho de Javali", "Wild Boar Loin", "19,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
  d("meat", "Picanha", "Picanha", "19,90", "Arroz, feijão preto e batatas fritas", "Rice, black beans and fries"),
  // Peixe
  d("fish", "Salmão Grelhado", "Grilled Salmon", "18,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
  d("fish", "Dourada Grelhada", "Grilled Sea Bream", "18,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
  d("fish", "Robalo Grelhado", "Grilled Sea Bass", "18,90", "Batata murro e legumes salteados", "Smashed potatoes and sautéed vegetables"),
  d("fish", "Lombo de Bacalhau à Lagareiro", "Cod Loin à Lagareiro", "20,90", "Batata murro e brócolos salteados", "Smashed potatoes and sautéed broccoli"),
  d("fish", "Polvo à Lagareiro", "Octopus à Lagareiro", "20,90", "Batata doce assada", "Roasted sweet potato", true),
  // Hambúrgueres
  d("burgers", "Vale", "Vale", "11,50", "Mix de alfaces, tomate e queijo cheddar", "Mixed lettuce, tomato and cheddar"),
  d("burgers", "Vale com Ovo", "Vale with Egg", "11,90", "Mix de alfaces, tomate, queijo cheddar e ovo", "Mixed lettuce, tomato, cheddar and egg"),
  d("burgers", "Bacon", "Bacon", "12,50", "Mix de alfaces, tomate, queijo cheddar e bacon", "Mixed lettuce, tomato, cheddar and bacon"),
  d("burgers", "Bacon com Ovo", "Bacon with Egg", "12,90", "Mix de alfaces, tomate, queijo cheddar, bacon e ovo", "Mixed lettuce, tomato, cheddar, bacon and egg"),
  d("burgers", "Brie", "Brie", "13,50", "Mix de alfaces, tomate, cebola confitada e brie", "Mixed lettuce, tomato, caramelised onion and brie"),
  d("burgers", "Brie com Ovo", "Brie with Egg", "13,90", "Mix de alfaces, tomate, cebola confitada, brie e ovo", "Mixed lettuce, tomato, caramelised onion, brie and egg"),
  d("burgers", "Cogumelo Portobello", "Portobello Mushroom", "13,90", "Mix de alfaces, tomate, cebola confitada e queijo cheddar", "Mixed lettuce, tomato, caramelised onion and cheddar"),
  d("burgers", "Courgette em Pão Beterraba", "Courgette in Beetroot Bun", "13,90", "Mix de alfaces, tomate, cebola confitada e queijo cheddar", "Mixed lettuce, tomato, caramelised onion and cheddar"),
  d("burgers", "Tofu em Pão Beterraba", "Tofu in Beetroot Bun", "13,90", "Mix de alfaces, tomate, cebola confitada e queijo cheddar", "Mixed lettuce, tomato, caramelised onion and cheddar"),
  d("burgers", "Vale Tudo", "Vale Tudo", "14,90", "Mix de alfaces, tomate, cebola confitada, queijo cheddar, ananás, presunto e ovo", "Mixed lettuce, tomato, caramelised onion, cheddar, pineapple, ham and egg"),
  // Saladas
  d("salads", "Salada de Frango", "Chicken Salad", "14,90", "Mix de alfaces, azeitona preta, cenoura, tomate cherry, milho, frango com molho iogurte", "Mixed lettuce, black olives, carrot, cherry tomato, corn, chicken with yoghurt dressing"),
  d("salads", "Salada de Salmão", "Salmon Salad", "15,90", "Mix de alfaces, cebola roxa, tomate cherry, queijo parmesão, nozes, salmão com molho iogurte", "Mixed lettuce, red onion, cherry tomato, parmesan, walnuts, salmon with yoghurt dressing"),
  d("salads", "Salada de Camarão", "Prawn Salad", "15,90", "Mix de alfaces, cebola roxa, tomate cherry, manga, camarões e amendoins fritos com molho mil ilhas", "Mixed lettuce, red onion, cherry tomato, mango, prawns and fried peanuts with thousand island dressing"),
  // Outros
  d("others", "Hambúrguer no Pão", "Burger in a Bun", "8,90", "Queijo cheddar e batatas fritas", "Cheddar and fries"),
  d("others", "Barritas de Pescada", "Hake Fish Sticks", "8,90", "Arroz e batatas fritas", "Rice and fries"),
  d("others", "Bifinho de Frango Grelhado", "Grilled Chicken Steak", "8,90", "Arroz e batatas fritas", "Rice and fries"),
  d("others", "Omelete Simples", "Plain Omelette", "9,90", "Salada e batatas fritas", "Salad and fries"),
  d("others", "Omelete de Fiambre ou Queijo", "Ham or Cheese Omelette", "11,90", "Salada e batatas fritas", "Salad and fries"),
  d("others", "Omelete de Fiambre e Queijo", "Ham and Cheese Omelette", "12,90", "Salada e batatas fritas", "Salad and fries"),
  d("others", "Brás de Cogumelos", "Mushroom Brás", "14,90", "Cogumelos, cebola, ovo e batata palha", "Mushrooms, onion, egg and straw potatoes"),
  d("others", "Omelete de Camarão", "Prawn Omelette", "14,90", "Salada e batatas fritas", "Salad and fries"),
  d("others", "Arroz Frito Vegetariano Oriental", "Oriental Vegetarian Fried Rice", "14,90", "Cogumelos, cebola, brócolos, cenoura, milho, ovo batido", "Mushrooms, onion, broccoli, carrot, corn, scrambled egg"),
  d("others", "Poke Vegan Tofu", "Vegan Tofu Poke", "14,90", "Arroz, cebola roxa, manga, abacaxi, pepino, favas de soja, cenoura com molho soja", "Rice, red onion, mango, pineapple, cucumber, edamame, carrot with soy sauce"),
  d("others", "Strogonoff de Camarão", "Prawn Stroganoff", "16,90", "Arroz e batatas fritas", "Rice and fries"),
];
