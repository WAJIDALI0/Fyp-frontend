import React from 'react';
import { useParams } from 'react-router-dom';

import WithdrawPayoneer from './WithdrawPayoneer';
import WithdrawJazzCash from './WithdrawJazzCash';
import WithdrawEasyPaisa from './WithdrawEasyPaisa';
import WithdrawDebitCard from './WithdrawDebitCard';

const WithdrawHandler = () => {
  const { method } = useParams();

  const components = {
    payoneer: <WithdrawPayoneer />,
    jazzcash: <WithdrawJazzCash />,
    easypaisa: <WithdrawEasyPaisa />,
    debitcard: <WithdrawDebitCard />,
  };

  return components[method] || <p className="text-danger p-4">Invalid withdrawal method.</p>;
};

export default WithdrawHandler;
