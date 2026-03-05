let customers = [
  {
    id: 1,
    name: "John",
    balance: 5000,
    transactions: [],
  },
  {
    id: 2,
    name: "Amy",
    balance: 5000,
    transactions: [],
  },
];

function checkBalance(id) {
  const customer = customers.find((customer) => customer.id === id);
  return customer.balance;
}

function deposit(id, amount) {
  const customer = customers.find((customer) => customer.id === id);

  const updatedCustomer = {
    ...customer,
    balance: customer.balance + amount,
    transactions: [
      ...customer.transactions,
      {
        type: "Credit",
        amount: amount,
        date: new Date(),
      },
    ],
  };

  return updatedCustomer;
}

function withdraw(id, amount) {
  const customer = customers.find((customer) => customer.id === id);

  if (customer.balance >= amount) {
    const updatedCustomer = {
      ...customer,
      balance: customer.balance - amount,
      transactions: [
        ...customer.transactions,
        {
          type: "Debit",
          amount: amount,
          date: new Date(),
        },
      ],
    };

    return updatedCustomer;
  } else {
    console.log("Insufficient funds");
  }
}

function showTransactions(id) {
  const customer = customers.find((customer) => customer.id === id);
  console.log(customer.transactions);
}

deposit(1, 1500);
checkBalance(1);
deposit(1, 1000);
checkBalance(1);
withdraw(1,20000)
checkBalance(1);
showTransactions(1)