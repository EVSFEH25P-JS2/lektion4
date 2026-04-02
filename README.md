---
author: Lektion 4 - Listor & conditional rendering
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 4

```javascript
items.map(item => <Card key={item.id} />);
```

## Dagens agenda

1. Frågor och repetition
2. Rendera listor med .map()
3. key-propen
4. Conditional rendering
5. Kahoot quiz
6. Övning med handledning

---

# Fråga

Jag upptäckte att länken till "Introduktion till React och JSX" under exercises vecka 1 inte fungerar, är det samma för andra?

# Svar

Nice catch. Länkarna är relativa, men dokumenten ligger ju i ett separat repo.

---

# Listor — varför?

De flesta appar visar listor: produkter, användare, meddelanden, sökresultat.

Vi behöver ett sätt att **transformera data till JSX** — det gör vi med `.map()`.

---

# Rendera en lista med .map()

```jsx
function FruitList() {
  const fruits = ["Äpple", "Banan", "Citron"];

  return (
    <ul>
      {fruits.map((fruit) => (
        <li>{fruit}</li>
      ))}
    </ul>
  );
}
```

Det fungerar, men React varnar — varje element behöver en `key`.

---

# key-propen

`key` hjälper React hålla koll på vilka element som lagts till, ändrats eller tagits bort:

```jsx
{fruits.map((fruit, index) => (
  <li key={index}>{fruit}</li>
))}
```

Index fungerar i enkla fall. Med riktig data — använd ett unikt ID:

```jsx
{users.map((user) => (
  <li key={user.id}>{user.name}</li>
))}
```

**Tumregel:** Har datan ett ID? Använd det. Annars funkar index.

---

# Rendera en lista av components

I praktiken renderar vi oftast components:

```jsx
function ProductList() {
  const products = [
    { id: 1, name: "Tangentbord", price: 899 },
    { id: 2, name: "Mus", price: 499 },
    { id: 3, name: "Skärm", price: 3499 },
  ];

  return (
    <div>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}
```

---

# Filtrera listor

Vi kan kedja `.filter()` före `.map()`:

```jsx
{products
  .filter((product) => product.price < 1000)
  .map((product) => (
    <p key={product.id}>
      {product.name} — {product.price} kr
    </p>
  ))}
```

---

# Snabbfråga

Vad händer om vi glömmer `key` i en lista?

Skriv i chatten!

---

# Svar

React visar en **varning i konsolen** och kan få problem med att uppdatera listan korrekt.

`key` är obligatoriskt på varje element i en `.map()`.

---

# Conditional rendering — ternary

Visa antingen det ena eller det andra:

```jsx
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn
        ? <p>Välkommen tillbaka!</p>
        : <p>Logga in för att fortsätta.</p>
      }
    </div>
  );
}
```

---

# Conditional rendering — &&

Visa något *bara om* ett villkor är sant:

```jsx
function Notification({ count }) {
  return (
    <div>
      <h1>Inkorg</h1>
      {count > 0 && <p>Du har {count} nya meddelanden.</p>}
    </div>
  );
}
```

---

# Varning: 0 med &&

```jsx
// Fel — visar "0" om count är 0
{count && <p>Meddelanden: {count}</p>}

// Rätt — explicit boolean
{count > 0 && <p>Meddelanden: {count}</p>}
```

`{0 && <Something />}` renderar `0` på skärmen, inte ingenting.

---

# Early return

Avbryt renderingen tidigt:

```jsx
function UserProfile({ user }) {
  if (!user) {
    return <p>Ingen användare hittad.</p>;
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

---

# Villkorliga CSS-klasser

```jsx
function Tab({ label, isActive }) {
  return (
    <button className={isActive ? "tab active" : "tab"}>
      {label}
    </button>
  );
}
```

---

# Snabbfråga

Vad renderas?

```jsx
{items.map((item) => {
  <li key={item.id}>{item.name}</li>
})}
```

Skriv i chatten!

---

# Svar

**Ingenting!** Glömt `return`.

Med `{}` (block body) måste vi skriva `return` explicit:

```jsx
// Rätt — med return
{items.map((item) => {
  return <li key={item.id}>{item.name}</li>;
})}

// Rätt — med parenteser (implicit return)
{items.map((item) => (
  <li key={item.id}>{item.name}</li>
))}
```

---

# Sammanfattning

- `.map()` transformerar arrayer till JSX
- Varje element behöver en unik `key`
- Ternary (`? :`) för "visa A eller B"
- `&&` för "visa A om sant"
- Early return för edge cases
- `.filter()` + `.map()` för filtrerade listor
