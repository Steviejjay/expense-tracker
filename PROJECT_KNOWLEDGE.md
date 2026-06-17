# 📁 PROJECT KNOWLEDGE FILE
## Expense Tracker — Persistent Reference

---

### Project
- **Name:** Expense Tracker
- **Type:** Frontend-only React app (no backend, no auth)
- **Purpose:** Learning project to build React fundamentals progressively

---

### Tech Stack
- Vite + React (JavaScript)
- Tailwind CSS (via official Vite plugin)
- react-router-dom
- Node v24, npm v11
- VS Code + GitHub Copilot + Claude

---

### Project Scope (strict)
**Included:**
- Add income/expense transactions
- Display transaction list
- Show balance (income - expense)
- Delete transactions
- ✅ localStorage saving (complete)

**Excluded (do not suggest):**
- Backend / API
- Authentication
- Initial/starting balance input
- Advanced architecture patterns

---

### Folder Structure
```
src/
  components/
    Balance.jsx
    AddTransaction.jsx
    TransactionList.jsx
  App.jsx
  main.jsx
```

---

### Architectural Decisions
- **State lives in App.jsx** (lifted state up)
- App passes data down to children via props
- Functions that update state live in App.jsx, passed down as props
- `handleSubmit` lives in AddTransaction (Copilot pattern — calls setTransactions via prop directly; valid but less clean)
- `handleDelete` lives in App.jsx (correct pattern)
- No global state management (no Redux, no Context yet)
- localStorage key used: `"savedTransactions"`

---

### Transaction Object Shape
```js
{
  id: Date.now(),
  description: "e.g. Bought feed",
  amount: 5000,
  type: "income" | "expense"
}
```

---

### localStorage Pattern (App.jsx)

**Reading on load (useState callback):**
```js
const [transactions, setTransactions] = useState(() => {
  const saved = localStorage.getItem("savedTransactions");
  return saved ? JSON.parse(saved) : [];
});
```

**Writing on change (useEffect):**
```js
useEffect(() => {
  localStorage.setItem("savedTransactions", JSON.stringify(transactions));
}, [transactions]);
```

---

### Current Progress
- ✅ Day 1 — Project setup, components, lifting state concept
- ✅ Day 2 — useState, props, balance calc, add & delete transactions
- ✅ Day 3 — localStorage + useEffect (complete)
- ⏳ Day 4 — UI polish with Tailwind OR error handling (TBD)

---

### Concepts Jay Has Solidly Understood
- Lifting state up — why it's needed and how data flows down via props
- useState — tracking changing data, passing state to siblings via parent
- useEffect — watching for changes, dependency array, side effects
- localStorage — key/value storage, JSON.stringify/parse, persistence across reloads
- Arrow functions — when `return` is needed (curly braces) vs implicit (no braces)

---

### Teaching Preferences (Claude rules)
- One step at a time — wait for confirmation before proceeding
- Explain WHY before HOW
- Short, focused responses — no overwhelm
- Encourage Jay to try first before giving solutions
- Use beginner-friendly analogies
- Voice-friendly explanations
- Don't repeat already-known concepts

---

### GitHub Copilot Delegation Rules
**Use Copilot for:**
- Repetitive JSX / boilerplate
- Simple component shells
- Styling markup
- Form structure (e.g. AddTransaction form)

**Use Claude for:**
- useState / logic decisions
- Component design / data flow
- Architecture choices
- Debugging concepts

Always say: 👉 "This is a GitHub Copilot task" when delegating.

---

### Coding Conventions
- Omit `.jsx` extension in imports
- Components in PascalCase
- One component per file
- `className` (not class) for Tailwind
