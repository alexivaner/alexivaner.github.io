import React, { useId, useState } from 'react';
import { Localized } from '../i18n/I18n.jsx';
import '../../styles/ourtrip-conversation.css';

const scenarios = {
  chat: {
    label: 'Log by chat',
    turns: [
      'Lunch was NT$180.',
      'Which account did you pay with?',
      'My credit card.',
      'Recorded NT$180 for lunch. Dining expenses and your card balance have been updated.'
    ]
  },
  receipt: {
    label: 'Read an invoice',
    turns: [
      'I paid this invoice yesterday.',
      'I read NT$680 from the invoice. Which account did you pay with?',
      'My checking account.',
      'Review the draft: NT$680 from checking, paid yesterday.',
      'Confirm.',
      'Saved the expense to your ledger.'
    ]
  },
  report: {
    label: 'Ask for a report',
    turns: [
      'How much did I spend this month?',
      'You spent NT$12,480 this month. Dining accounts for NT$3,200.'
    ]
  }
};

export default function FinancePreview() {
  const threadId = useId();
  const [scenario, setScenario] = useState('chat');
  const [shown, setShown] = useState(2);
  const { turns } = scenarios[scenario];
  const complete = shown >= turns.length;

  return <Localized><figure className="finance-preview conversation-figure">
    <div className="conversation-toolbar">
      <div className="conversation-scenarios" role="group" aria-label="Conversation examples">
        {Object.entries(scenarios).map(([id, { label }]) => (
          <button type="button" key={id} aria-pressed={scenario === id} aria-controls={threadId}
            onClick={() => { setScenario(id); setShown(2); }}>{label}</button>
        ))}
      </div>
    </div>
    <ol id={threadId} className="conversation-thread" role="list" aria-live="polite">
      {turns.slice(0, shown).map((message, index) => (
        <li key={message} className={index % 2 ? 'conversation-reply' : 'conversation-request'}>
          <strong>{index % 2 ? 'OurFinance' : 'You'}</strong>
          {scenario === 'receipt' && index === 0 && <span className="finance-attachment">Sample invoice photo</span>}
          <p>{message}</p>
        </li>
      ))}
    </ol>
    {turns.length > 2 && <button type="button" className="conversation-play finance-continue" aria-controls={threadId}
      onClick={() => setShown(complete ? 2 : shown + 2)}>{complete ? 'Replay chat' : 'Continue chat'}</button>}
    <figcaption>Simulated Telegram chat with fictional amounts.</figcaption>
  </figure></Localized>;
}
