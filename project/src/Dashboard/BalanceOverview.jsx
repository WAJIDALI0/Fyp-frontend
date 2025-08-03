import React from 'react';
import { Card, ProgressBar } from 'react-bootstrap';

const BalanceOverview = () => {
  const balance = 4520;
  const goal = 10000;
  const progress = (balance / goal) * 100;

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title>Current Balance</Card.Title>
        <Card.Text>${balance.toLocaleString()}</Card.Text>
        <ProgressBar now={progress} label={`${progress.toFixed(0)}%`} />
      </Card.Body>
    </Card>
  );
};

export default BalanceOverview;
