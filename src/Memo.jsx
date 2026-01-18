import React, { useEffect, useMemo, useState } from 'react';

// function Count() {
//   const [count, setCount] = useState(0);

//   const expensiveValue = useMemo(() => {
//     return count * 2;
//   }, [count]);

//   return (
//     <>
//       <p>count: {count}</p>

//       <p>Double: {expensiveValue}</p>
//       <button onClick={() => setCount(count + 1)}>+</button>
//     </>
//   );
// }

function Counter() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);
  // TODO: useMemo to calculate doubleCount

  const expenceValue = useMemo(() => {
    let total = 0;

    for (let i = 0; i < 100000000; i++) {
      total += i;
    }
    return count * 2;
  }, [count]);

  return (
    <div
      style={{
        background: dark ? '#333' : '#eee',
        color: dark ? '#fff' : '#000',
        padding: '20px',
      }}
    >
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>

      <p>Count: {count}</p>
      <p>Double: {expenceValue}</p>

      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default function Memo() {
  return (
    <div>
      <Counter />
    </div>
  );
}
