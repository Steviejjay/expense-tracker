const Balance = ({ transactions }) => {
  let balance = 0;
  transactions.forEach((transaction) =>
    transaction.type === "income" ? (balance += transaction.amount) : (balance -= transaction.amount)
  );

  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg p-6 text-center">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500 mb-2">Your Balance</p>
      <p className="text-4xl font-semibold text-slate-900">${balance.toFixed(2)}</p>
      <p className="mt-2 text-sm text-slate-500">Available funds after expenses</p>
    </div>
  );
};

export default Balance;
