"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [paymentTransactions, setPaymentTransactions] = useState([]);
  useEffect(() => {
    fetch("/informations/paymentsTransactions.json")
      .then((res) => res.json())
      .then((json) => setPaymentTransactions(json))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <header>
        <h1>List of Transactions</h1>
      </header>
      <section>
        <div>
          <input type="text" />
          <button>search</button>
        </div>
        <div>
          <h2>List of payments</h2>
          <ul>
            {paymentTransactions.map((transaction: any) => (
              <li key={transaction.id}>
                <p>{transaction.description}</p>
                <p>{transaction.amount}</p>
                <p>{transaction.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
