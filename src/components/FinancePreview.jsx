import React, { useState } from 'react';
import { Localized, useI18n } from '../i18n/I18n.jsx';

const examples = {
  purchase: {
    account: 'Groceries',
    credit: 'Credit card',
    amount: 48,
    spending: 48,
    note: 'A purchase adds to spending and increases the card balance.'
  },
  payment: {
    account: 'Credit card',
    credit: 'Checking',
    amount: 48,
    spending: 0,
    note: 'A card payment clears the balance without counting the purchase twice.'
  }
};

export default function FinancePreview() {
  const [kind, setKind] = useState('purchase');
  const entry = examples[kind];
  const { locale } = useI18n();
  const usd = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'code' });
  return <Localized><div className="finance-preview">
    <p className="finance-label">Interactive preview · Fictional data</p>
    <div className="finance-switch">
      <button type="button" aria-pressed={kind === 'purchase'} onClick={() => setKind('purchase')}>Card purchase</button>
      <button type="button" aria-pressed={kind === 'payment'} onClick={() => setKind('payment')}>Card payment</button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="finance-spending"><span>Spending added</span><strong>{usd.format(entry.spending)}</strong></div>
      <dl className="finance-journal">
        <div><dt>Debit</dt><dd><span>{entry.account}</span><strong>{usd.format(entry.amount)}</strong></dd></div>
        <div><dt>Credit</dt><dd><span>{entry.credit}</span><strong>{usd.format(entry.amount)}</strong></dd></div>
      </dl>
      <p className="finance-note">{entry.note}</p>
    </div>
  </div></Localized>;
}
