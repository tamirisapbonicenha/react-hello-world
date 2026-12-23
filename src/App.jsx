import { useState } from 'react';

export default function App() {
  const [contagem, setContagem] = useState(0);

  return (
    <>
      <h1>Hello World</h1>
      <p>{contagem}</p>
      <button type="button" onClick={() => setContagem((c) => c + 1)}>
        Incrementar
      </button>
    </>
  );
}
