import React from 'react';
import { Localized } from '../i18n/I18n.jsx';

export default function FinanceFeatures({ features, headingLevel = 4 }) {
  const Heading = `h${headingLevel}`;
  return <Localized><section className="finance-features">
    <Heading>Inside the dashboard</Heading>
    <dl>
      {features.map(({ title, text }) => (
        <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
      ))}
    </dl>
  </section></Localized>;
}
