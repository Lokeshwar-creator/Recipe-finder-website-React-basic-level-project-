import { useState, useMemo } from "react";

const RECIPES = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    category: "Pasta",
    cuisine: "Italian",
    time: 25,
    difficulty: "Medium",
    calories: 520,
    servings: 4,
    tags: ["pasta", "egg", "cheese", "quick"],
    ingredients: ["400g spaghetti", "200g pancetta", "4 eggs", "100g Pecorino Romano", "100g Parmesan", "Black pepper", "Salt"],
    steps: [
      "Boil spaghetti in salted water until al dente.",
      "Fry pancetta in a pan until crispy.",
      "Whisk eggs with grated cheeses and black pepper.",
      "Drain pasta, reserve some pasta water.",
      "Remove pan from heat, combine pasta with pancetta.",
      "Pour egg mixture over pasta, tossing quickly.",
      "Add pasta water to loosen if needed. Serve immediately."
    ],
    emoji: "🍝",
    color: "#F4A261"
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    category: "Curry",
    cuisine: "Indian",
    time: 45,
    difficulty: "Medium",
    calories: 430,
    servings: 4,
    tags: ["chicken", "spicy", "curry", "indian"],
    ingredients: ["600g chicken breast", "200ml yogurt", "2 onions", "400g canned tomatoes", "200ml cream", "Garlic", "Ginger", "Garam masala", "Cumin", "Turmeric", "Paprika"],
    steps: [
      "Marinate chicken in yogurt and spices for 30 mins.",
      "Grill or pan-fry the chicken until charred.",
      "Sauté onions, garlic, and ginger until golden.",
      "Add tomatoes and spices, simmer for 15 minutes.",
      "Add grilled chicken to the sauce.",
      "Pour in cream and simmer for 10 minutes.",
      "Garnish with cilantro and serve with rice or naan."
    ],
    emoji: "🍛",
    color: "#E76F51"
  },
  {
    id: 3,
    name: "Avocado Toast",
    category: "Breakfast",
    cuisine: "Modern",
    time: 10,
    difficulty: "Easy",
    calories: 290,
    servings: 2,
    tags: ["avocado", "vegan", "quick", "healthy"],
    ingredients: ["2 slices sourdough bread", "1 ripe avocado", "Lemon juice", "Red chili flakes", "Salt", "Pepper", "Optional: poached eggs"],
    steps: [
      "Toast the sourdough slices until golden.",
      "Halve the avocado and remove the pit.",
      "Scoop avocado into a bowl and mash with a fork.",
      "Season with lemon juice, salt, and pepper.",
      "Spread mashed avocado on toast.",
      "Top with chili flakes and optional toppings."
    ],
    emoji: "🥑",
    color: "#2A9D8F"
  },
  {
    id: 4,
    name: "Classic Beef Burger",
    category: "Grills",
    cuisine: "American",
    time: 20,
    difficulty: "Easy",
    calories: 650,
    servings: 2,
    tags: ["beef", "burger", "grill", "comfort"],
    ingredients: ["400g ground beef", "2 burger buns", "Lettuce", "Tomato", "Onion", "Cheddar cheese", "Ketchup", "Mustard", "Salt", "Pepper"],
    steps: [
      "Season ground beef with salt and pepper.",
      "Shape into 2 equal patties.",
      "Grill on high heat for 4 min each side.",
      "Add cheese in the last minute of cooking.",
      "Toast the buns lightly.",
      "Assemble with lettuce, tomato, onion, and sauces."
    ],
    emoji: "🍔",
    color: "#E9C46A"
  },
  {
    id: 5,
    name: "Caesar Salad",
    category: "Salad",
    cuisine: "American",
    time: 15,
    difficulty: "Easy",
    calories: 280,
    servings: 2,
    tags: ["salad", "healthy", "quick", "vegetarian"],
    ingredients: ["1 romaine lettuce", "Croutons", "Parmesan", "Caesar dressing", "Lemon juice", "Black pepper"],
    steps: [
      "Wash and chop romaine lettuce.",
      "Make or use store-bought Caesar dressing.",
      "Toss lettuce with dressing generously.",
      "Add croutons and shaved Parmesan.",
      "Squeeze fresh lemon juice over top.",
      "Season with cracked black pepper."
    ],
    emoji: "🥗",
    color: "#57CC99"
  },
  {
    id: 6,
    name: "Margherita Pizza",
    category: "Pizza",
    cuisine: "Italian",
    time: 35,
    difficulty: "Medium",
    calories: 480,
    servings: 2,
    tags: ["pizza", "cheese", "vegetarian", "italian"],
    ingredients: ["Pizza dough", "200g San Marzano tomatoes", "200g fresh mozzarella", "Fresh basil", "Olive oil", "Salt"],
    steps: [
      "Preheat oven to 250°C / 480°F with a pizza stone.",
      "Roll out dough to your desired thickness.",
      "Crush tomatoes and spread on dough.",
      "Tear mozzarella and scatter over sauce.",
      "Drizzle olive oil and season.",
      "Bake for 10–12 minutes until crust is golden.",
      "Top with fresh basil leaves before serving."
    ],
    emoji: "🍕",
    color: "#E63946"
  },
  {
    id: 7,
    name: "Miso Ramen",
    category: "Soup",
    cuisine: "Japanese",
    time: 40,
    difficulty: "Hard",
    calories: 510,
    servings: 2,
    tags: ["ramen", "japanese", "soup", "noodles"],
    ingredients: ["200g ramen noodles", "3 tbsp miso paste", "Chicken stock", "Soft-boiled eggs", "Corn", "Nori", "Spring onions", "Sesame oil", "Soy sauce"],
    steps: [
      "Soft-boil eggs for 6.5 minutes, marinate in soy.",
      "Heat chicken stock in a pot.",
      "Whisk miso paste into the stock.",
      "Cook ramen noodles per package instructions.",
      "Divide noodles into bowls.",
      "Pour hot miso broth over noodles.",
      "Top with halved eggs, corn, nori, and spring onions."
    ],
    emoji: "🍜",
    color: "#8338EC"
  },
  {
    id: 8,
    name: "Chocolate Lava Cake",
    category: "Dessert",
    cuisine: "French",
    time: 20,
    difficulty: "Medium",
    calories: 380,
    servings: 4,
    tags: ["chocolate", "dessert", "baking", "sweet"],
    ingredients: ["200g dark chocolate", "100g butter", "4 eggs", "100g sugar", "60g flour", "Pinch of salt", "Cocoa powder for dusting"],
    steps: [
      "Preheat oven to 220°C / 425°F.",
      "Melt chocolate and butter together.",
      "Whisk eggs and sugar until pale.",
      "Fold chocolate mixture into eggs.",
      "Fold in flour and salt.",
      "Pour into greased ramekins.",
      "Bake for 10–12 minutes. Center should be gooey.",
      "Rest 1 minute, then invert onto plates."
    ],
    emoji: "🍫",
    color: "#6D4C41"
  },
  {
    id: 9,
    name: "Greek Salad",
    category: "Salad",
    cuisine: "Greek",
    time: 10,
    difficulty: "Easy",
    calories: 220,
    servings: 2,
    tags: ["salad", "vegan", "healthy", "quick"],
    ingredients: ["2 tomatoes", "1 cucumber", "1 red onion", "200g feta cheese", "Kalamata olives", "Olive oil", "Oregano", "Salt"],
    steps: [
      "Chop tomatoes, cucumber, and onion roughly.",
      "Combine in a large bowl.",
      "Add olives and crumbled feta.",
      "Drizzle generously with olive oil.",
      "Sprinkle oregano and season with salt.",
      "Toss gently and serve immediately."
    ],
    emoji: "🫒",
    color: "#06D6A0"
  },
  {
    id: 10,
    name: "Banana Pancakes",
    category: "Breakfast",
    cuisine: "American",
    time: 15,
    difficulty: "Easy",
    calories: 310,
    servings: 2,
    tags: ["banana", "breakfast", "sweet", "quick"],
    ingredients: ["2 ripe bananas", "2 eggs", "Pinch of cinnamon", "Pinch of salt", "Butter for frying", "Maple syrup to serve"],
    steps: [
      "Mash bananas in a bowl until smooth.",
      "Beat in the eggs thoroughly.",
      "Add cinnamon and salt.",
      "Heat butter in a non-stick pan.",
      "Drop spoonfuls of batter into pan.",
      "Cook 2 min per side until golden.",
      "Serve with maple syrup and fresh fruit."
    ],
    emoji: "🥞",
    color: "#FFCA3A"
  },
  {
    id: 11,
    name: "Beef Tacos",
    category: "Mexican",
    cuisine: "Mexican",
    time: 25,
    difficulty: "Easy",
    calories: 390,
    servings: 4,
    tags: ["tacos", "beef", "mexican", "spicy"],
    ingredients: ["500g ground beef", "8 corn tortillas", "1 onion", "2 garlic cloves", "Cumin", "Chili powder", "Salsa", "Sour cream", "Cilantro", "Lime"],
    steps: [
      "Sauté onion and garlic until soft.",
      "Add beef and cook until browned.",
      "Season with cumin, chili powder, salt.",
      "Warm tortillas in a dry pan.",
      "Fill tortillas with beef mixture.",
      "Top with salsa, sour cream, and cilantro.",
      "Squeeze lime juice over all tacos."
    ],
    emoji: "🌮",
    color: "#FB5607"
  },
  {
    id: 12,
    name: "Mushroom Risotto",
    category: "Rice",
    cuisine: "Italian",
    time: 40,
    difficulty: "Hard",
    calories: 440,
    servings: 4,
    tags: ["vegetarian", "italian", "rice", "mushroom"],
    ingredients: ["300g Arborio rice", "400g mixed mushrooms", "1L vegetable stock", "1 onion", "3 garlic cloves", "White wine", "Parmesan", "Butter", "Olive oil", "Thyme"],
    steps: [
      "Heat stock and keep warm in a separate pot.",
      "Sauté onion and garlic in olive oil.",
      "Add mushrooms and cook until golden.",
      "Add rice and toast for 2 minutes.",
      "Pour in wine and stir until absorbed.",
      "Add stock one ladle at a time, stirring constantly.",
      "After 18 mins, stir in butter and Parmesan.",
      "Rest for 2 minutes, then serve."
    ],
    emoji: "🍄",
    color: "#9B5DE5"
  }
];

const CATEGORIES = ["All", ...new Set(RECIPES.map(r => r.category))];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

const DifficultyBadge = ({ level }) => {
  const colors = { Easy: "#57CC99", Medium: "#F4A261", Hard: "#E63946" };
  return (
    <span style={{
      background: colors[level] + "22",
      color: colors[level],
      border: `1px solid ${colors[level]}44`,
      borderRadius: "20px",
      padding: "2px 10px",
      fontSize: "11px",
      fontWeight: "700",
      letterSpacing: "0.05em",
      textTransform: "uppercase"
    }}>{level}</span>
  );
};

const RecipeCard = ({ recipe, onClick }) => (
  <div onClick={() => onClick(recipe)} style={{
    background: "#1a1a2e",
    border: "1px solid #ffffff11",
    borderRadius: "16px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    position: "relative"
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${recipe.color}33`; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
  >
    <div style={{
      height: "110px",
      background: `linear-gradient(135deg, ${recipe.color}33, ${recipe.color}11)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "56px",
      borderBottom: `1px solid ${recipe.color}22`
    }}>
      {recipe.emoji}
    </div>
    <div style={{ padding: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
        <h3 style={{ margin: 0, fontSize: "15px", fontFamily: "'Playfair Display', serif", color: "#f0f0f0", lineHeight: 1.3 }}>{recipe.name}</h3>
        <DifficultyBadge level={recipe.difficulty} />
      </div>
      <p style={{ margin: "0 0 12px", fontSize: "12px", color: "#888", fontFamily: "monospace" }}>{recipe.cuisine} • {recipe.category}</p>
      <div style={{ display: "flex", gap: "12px", fontSize: "12px", color: "#aaa" }}>
        <span>⏱ {recipe.time}m</span>
        <span>🔥 {recipe.calories} kcal</span>
        <span>👤 {recipe.servings}</span>
      </div>
    </div>
  </div>
);

const Modal = ({ recipe, onClose }) => {
  if (!recipe) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
      backdropFilter: "blur(4px)"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0f0f1a",
        border: `1px solid ${recipe.color}44`,
        borderRadius: "20px",
        maxWidth: "600px",
        width: "100%",
        maxHeight: "85vh",
        overflowY: "auto",
        boxShadow: `0 0 60px ${recipe.color}33`
      }}>
        <div style={{
          background: `linear-gradient(135deg, ${recipe.color}33, ${recipe.color}11)`,
          padding: "32px",
          textAlign: "center",
          borderBottom: `1px solid ${recipe.color}22`,
          position: "relative"
        }}>
          <button onClick={onClose} style={{
            position: "absolute", top: "16px", right: "16px",
            background: "#ffffff11", border: "none", color: "#fff",
            width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer",
            fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center"
          }}>✕</button>
          <div style={{ fontSize: "72px", marginBottom: "12px" }}>{recipe.emoji}</div>
          <h2 style={{ margin: "0 0 8px", fontFamily: "'Playfair Display', serif", color: "#f0f0f0", fontSize: "26px" }}>{recipe.name}</h2>
          <p style={{ margin: 0, color: "#888", fontSize: "14px" }}>{recipe.cuisine} • {recipe.category}</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "16px", flexWrap: "wrap" }}>
            <span style={{ background: "#ffffff11", borderRadius: "20px", padding: "4px 14px", fontSize: "13px", color: "#ccc" }}>⏱ {recipe.time} min</span>
            <span style={{ background: "#ffffff11", borderRadius: "20px", padding: "4px 14px", fontSize: "13px", color: "#ccc" }}>🔥 {recipe.calories} kcal</span>
            <span style={{ background: "#ffffff11", borderRadius: "20px", padding: "4px 14px", fontSize: "13px", color: "#ccc" }}>👤 {recipe.servings} servings</span>
            <DifficultyBadge level={recipe.difficulty} />
          </div>
        </div>

        <div style={{ padding: "28px" }}>
          <section style={{ marginBottom: "28px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: recipe.color, marginTop: 0, marginBottom: "14px", fontSize: "18px" }}>Ingredients</h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {recipe.ingredients.map((ing, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#ccc" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: recipe.color, flexShrink: 0 }} />
                  {ing}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: recipe.color, marginTop: 0, marginBottom: "14px", fontSize: "18px" }}>Instructions</h3>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {recipe.steps.map((step, i) => (
                <li key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <span style={{
                    minWidth: "26px", height: "26px", borderRadius: "50%",
                    background: recipe.color + "22", border: `1px solid ${recipe.color}44`,
                    color: recipe.color, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: "700", flexShrink: 0, marginTop: "1px"
                  }}>{i + 1}</span>
                  <p style={{ margin: 0, fontSize: "14px", color: "#ccc", lineHeight: 1.6 }}>{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {recipe.tags.map(tag => (
              <span key={tag} style={{
                background: "#ffffff08", border: "1px solid #ffffff18",
                color: "#888", borderRadius: "20px", padding: "3px 10px", fontSize: "12px"
              }}>#{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function RecipeFinder({ user, onLogout }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [maxTime, setMaxTime] = useState(120);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState("name");

  const filtered = useMemo(() => {
    return RECIPES
      .filter(r => {
        const q = search.toLowerCase();
        const matchSearch = !q || r.name.toLowerCase().includes(q) || r.tags.some(t => t.includes(q)) || r.cuisine.toLowerCase().includes(q) || r.ingredients.some(i => i.toLowerCase().includes(q));
        const matchCat = category === "All" || r.category === category;
        const matchDiff = difficulty === "All" || r.difficulty === difficulty;
        const matchTime = r.time <= maxTime;
        return matchSearch && matchCat && matchDiff && matchTime;
      })
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "time") return a.time - b.time;
        if (sort === "calories") return a.calories - b.calories;
        return 0;
      });
  }, [search, category, difficulty, maxTime, sort]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080814",
      fontFamily: "'DM Sans', sans-serif",
      color: "#f0f0f0"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <header style={{
        padding: "40px 24px 0",
        textAlign: "center",
        maxWidth: "900px",
        margin: "0 auto"
      }}>
        {user && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <span style={{ fontSize: '13px', color: '#666' }}>
              👋 <strong style={{ color: '#F4A261' }}>{user.name}</strong>
            </span>
            <button onClick={onLogout} style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px', color: '#888', padding: '6px 14px', fontSize: '12px',
              cursor: 'pointer', fontFamily: 'inherit'
            }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(230,57,70,0.15)'; e.currentTarget.style.color='#e63946'; }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='#888'; }}
            >Sign out</button>
          </div>
        )}
        <div style={{ fontSize: "13px", letterSpacing: "0.2em", color: "#F4A261", textTransform: "uppercase", marginBottom: "12px", fontWeight: "500" }}>
          ✦ Recipe Collection ✦
        </div>
        <h1 style={{
          margin: "0 0 8px",
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(32px, 6vw, 56px)",
          fontWeight: "700",
          background: "linear-gradient(135deg, #f0f0f0, #888)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>Recipe Finder</h1>
        <p style={{ color: "#666", margin: "0 0 32px", fontSize: "15px" }}>
          {RECIPES.length} recipes · No internet needed
        </p>

        {/* Search */}
        <div style={{ position: "relative", maxWidth: "520px", margin: "0 auto 24px" }}>
          <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "18px" }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, ingredient, cuisine..."
            style={{
              width: "100%",
              padding: "14px 16px 14px 46px",
              background: "#1a1a2e",
              border: "1px solid #ffffff18",
              borderRadius: "12px",
              color: "#f0f0f0",
              fontSize: "15px",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.2s"
            }}
            onFocus={e => e.target.style.borderColor = "#F4A261"}
            onBlur={e => e.target.style.borderColor = "#ffffff18"}
          />
        </div>

        {/* Filters */}
        <div style={{
          display: "flex", flexWrap: "wrap", gap: "10px",
          justifyContent: "center", marginBottom: "12px"
        }}>
          {/* Category */}
          <select value={category} onChange={e => setCategory(e.target.value)} style={selectStyle}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
          </select>

          {/* Difficulty */}
          <select value={difficulty} onChange={e => setDifficulty(e.target.value)} style={selectStyle}>
            {DIFFICULTIES.map(d => <option key={d} value={d}>{d === "All" ? "Any Difficulty" : d}</option>)}
          </select>

          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)} style={selectStyle}>
            <option value="name">Sort: A–Z</option>
            <option value="time">Sort: Fastest</option>
            <option value="calories">Sort: Lowest Cal</option>
          </select>
        </div>

        {/* Time filter */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", justifyContent: "center", marginBottom: "32px" }}>
          <span style={{ fontSize: "13px", color: "#888" }}>Max time:</span>
          <input
            type="range" min="10" max="120" step="5" value={maxTime}
            onChange={e => setMaxTime(Number(e.target.value))}
            style={{ accentColor: "#F4A261", width: "140px", cursor: "pointer" }}
          />
          <span style={{ fontSize: "13px", color: "#F4A261", fontWeight: "600", minWidth: "48px" }}>{maxTime === 120 ? "Any" : `≤${maxTime}m`}</span>
        </div>
      </header>

      {/* Results */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px 60px" }}>
        <p style={{ color: "#555", fontSize: "13px", marginBottom: "20px" }}>
          {filtered.length} recipe{filtered.length !== 1 ? "s" : ""} found
        </p>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "#444" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🍽</div>
            <p style={{ fontSize: "16px" }}>No recipes match your filters.</p>
            <button onClick={() => { setSearch(""); setCategory("All"); setDifficulty("All"); setMaxTime(120); }}
              style={{ marginTop: "12px", background: "#F4A261", border: "none", color: "#000", padding: "10px 24px", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "20px"
          }}>
            {filtered.map(r => <RecipeCard key={r.id} recipe={r} onClick={setSelected} />)}
          </div>
        )}
      </main>

      <Modal recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

const selectStyle = {
  background: "#1a1a2e",
  border: "1px solid #ffffff18",
  borderRadius: "8px",
  color: "#ccc",
  padding: "8px 14px",
  fontSize: "13px",
  cursor: "pointer",
  outline: "none"
};