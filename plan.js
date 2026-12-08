// Edit this file each week. The app reads everything from here.
window.PLAN = {
  weekStart: "2026-12-07",
  headline: "No rice, no potato. Berries, eggs, Greek yogurt, lentils and gentle vegetables.",
  days: [
    { meals: [
      { slot: "Breakfast", food: "3 eggs, sautéed spinach, 1 tbsp ground flax", carbs: 4 },
      { slot: "Lunch", food: "Chicken thighs, zucchini, cucumber salad", carbs: 10 },
      { slot: "Snack", food: "Greek yogurt, ½ cup frozen blueberries, chia", carbs: 20 },
      { slot: "Dinner", food: "Ground turkey, green beans, carrots", carbs: 20 }
    ]},
    { meals: [
      { slot: "Breakfast", food: "Greek yogurt, ½ cup frozen strawberries, flax, scoop of whey", carbs: 20 },
      { slot: "Lunch", food: "Leftover turkey and green beans over cucumber and bell pepper", carbs: 15 },
      { slot: "Snack", food: "Peanut butter on celery", carbs: 6 },
      { slot: "Dinner", food: "Chicken thighs, roasted pumpkin, spinach", carbs: 25 }
    ]},
    { meals: [
      { slot: "Breakfast", food: "3 eggs and a whey shake", carbs: 8 },
      { slot: "Lunch", food: "Sardines or tuna, cucumber, bell pepper, ½ cup boiled and cooled Japanese sweet potato", carbs: 25 },
      { slot: "Snack", food: "Greek yogurt with chia", carbs: 8 },
      { slot: "Dinner", food: "Ground beef, zucchini, carrots", carbs: 15 }
    ]},
    { meals: [
      { slot: "Breakfast", food: "Greek yogurt, ½ cup raspberries, chia, scoop of whey", carbs: 15 },
      { slot: "Lunch", food: "Chicken thighs, green beans, ¼ cup lentils", carbs: 20 },
      { slot: "Snack", food: "2 boiled eggs", carbs: 1 },
      { slot: "Dinner", food: "Turkey chili with ¼ cup rinsed canned lentils, bell pepper, tomato", carbs: 25 }
    ]},
    { meals: [
      { slot: "Breakfast", food: "3 egg scramble with bell pepper and spinach", carbs: 6 },
      { slot: "Lunch", food: "Leftover chili", carbs: 25 },
      { slot: "Snack", food: "Greek yogurt and chia", carbs: 10 },
      { slot: "Dinner", food: "Baked chicken or sardines, roasted carrots, zucchini, ½ cup boiled Japanese sweet potato", carbs: 30 }
    ]}
  ],
  grocery: {
    "Protein": ["Eggs, 2 dozen", "Chicken thighs, about 3 lb", "Ground turkey, 2 lb", "Ground beef, 1 lb", "Canned sardines or tuna, 3 cans", "Whey isolate or pea protein"],
    "Dairy": ["Plain Greek yogurt, large tub", "Milk"],
    "Frozen": ["Spinach", "Green beans", "Blueberries", "Strawberries", "Raspberries"],
    "Produce": ["Zucchini", "Carrots", "Cucumbers", "Bell peppers", "Celery", "Pumpkin or squash", "1 Japanese sweet potato", "Tomatoes"],
    "Pantry": ["Chia seeds", "Ground flax", "Peanut butter", "Canned lentils", "Canned tomatoes", "Olive oil", "Salt and spices"]
  },
  rules: [
    { food: "White rice", call: "out", why: "Fast digesting, hard to dose, low fiber, more arsenic than other grains." },
    { food: "White and baked potato", call: "out", why: "Spikes about as fast as rice." },
    { food: "Baked sweet potato", call: "out", why: "Glycemic index runs around 80 to 94 when baked." },
    { food: "Boiled and cooled sweet potato", call: "small", why: "Glycemic index around 44 to 50. Keep to ½ cup, twice a week at most, with protein." },
    { food: "Frozen berries", call: "in", why: "Lowest sugar fruit with the most fiber. ½ to 1 cup with yogurt or protein." },
    { food: "Banana, grapes, mango", call: "small", why: "Spike faster. Keep small and pair with protein." },
    { food: "Garlic, onion, cauliflower, big bean portions", call: "small", why: "Ferment hard and bloat a sensitive gut." },
    { food: "Spinach, zucchini, carrots, cucumber, green beans, pumpkin, bell pepper", call: "in", why: "Gentle on the gut, low carb, good fiber." },
    { food: "Lentils and chickpeas", call: "small", why: "Fiber and protein, but only ¼ cup. Bigger portions bloat." },
    { food: "Oats and oatmeal", call: "out", why: "About 27 g of carbs per ½ cup dry and they still raise glucose, even steel cut. Cut for your numbers." }
  ],
  sources: [
    { label: "Sweet potato glycemic index by cooking method (USDA ARS)", url: "https://ars.usda.gov/ARSUserFiles/60701000/Sweetpotato%20Publications/s141.pdf" },
    { label: "Sweet potato varieties and cooking methods (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3205609" },
    { label: "Tim Spector on gut health, Diary of a CEO (summary)", url: "https://www.shortform.com/podcast/episode/the-diary-of-a-ceo-with-steven-bartlett-2026-01-26-episode-summary-the-microbiome-doctor-doctors-were-wrong-the-3-foods-you-should-eat-for-perfect-gut-health" },
    { label: "Jessie Inchauspé on food order and blood sugar (summary)", url: "https://summify.io/discover/the-scary-new-research-on-sugar-how-they-made-you-addicted-t-DnEJrg" },
    { label: "Monash University low FODMAP guide", url: "https://monashfodmap.com/documents/207/Monash_FODMAP_Resource_-_Step_1_Low_FODMAP_Diet.pdf" },
    { label: "Protein for muscle gain during fat loss (review)", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC13757920/" }
  ],
  note: "Carb counts are rough estimates. Check labels and set doses with your own ratios and your doctor."
};
