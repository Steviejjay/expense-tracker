import { useState, useEffect } from "react";
import Balance from "./components/Balance";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("savedTransactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedTransactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleDelete = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id),
    );
  };

  return (
    <div className="App">
      <Balance transactions={transactions} />
      <AddTransaction setTransactions={setTransactions} />
      <TransactionList
        transactions={transactions}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;
