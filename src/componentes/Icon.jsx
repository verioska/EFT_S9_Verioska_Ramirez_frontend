import React from 'react';
export default function Icon({
  name,
  size = 20
}) {
  const paths = {
    book: <><path d="M12 6.5C9.5 4.5 6 4 3 5v13c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5V5c-3-1-6-.5-9 1.5Z" /><path d="M12 6.5v13" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1M16 5.5a3 3 0 0 1 0 5.8M17 13a5 5 0 0 1 3.5 5v1" /></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
