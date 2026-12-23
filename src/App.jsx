import { useState } from 'react';

export default function App() {
  const [contagem, setContagem] = useState(0);

  return (
    <>
      <p>{contagem}</p>
      <button type="button" onClick={() => setContagem((c) => c + 1)}>
        Incrementar
      </button>
      <button type="button" onClick={() => setContagem((c) => Math.max(0, c - 1))}>
        Decrementar
      </button>
    </>
  );
}
