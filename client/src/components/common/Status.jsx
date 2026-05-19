import React from 'react';

function getStatusClass(value) {
  if (value === 'Новая') return 'new';
  if (value === 'Банкет назначен') return 'assigned';
  if (value === 'Банкет завершен') return 'finished';
  return 'default';
}

export default function Status({ value }) {
  return <span className={`status ${getStatusClass(value)}`}>{value}</span>;
}
