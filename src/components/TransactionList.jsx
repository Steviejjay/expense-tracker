

const TransactionList = ({ transactions, handleDelete }) => {
  return (
    <div>
      <h2>Transaction List</h2>
      {transactions.map((transaction) => (
        <div key={transaction.id}>
          <p>{transaction.description}</p>
          <p>{transaction.amount}</p>
          <button onClick={() => (handleDelete(transaction.id))}>Delete</button>
        </div>
      ) )}
    </div>
  );
};

export default TransactionList;
