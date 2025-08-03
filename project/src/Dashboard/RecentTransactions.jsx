import React from 'react';
import { ListGroup } from 'react-bootstrap';

const transactions = [
  { id: 1, description: 'Payment from Client A', amount: 500 },
  { id: 2, description: 'Payment from Client B', amount: 750 },
  // Add more transactions as needed
];

const RecentTransactions = () => (
  <div>
    <h4>Recent Transactions</h4>
    <ListGroup>
      {transactions.map(tx => (
        <ListGroup.Item key={tx.id}>
          {tx.description} - ${tx.amount}
        </ListGroup.Item>
      ))}
    </ListGroup>
  </div>
);

export default RecentTransactions;
