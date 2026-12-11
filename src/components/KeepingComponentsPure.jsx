import { useState } from 'react';

const Counter = ({ count }) => {
  return <p>Count: {count}</p>;
};

const KeepingComponentsPure = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <Counter count={count} />
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </>
  );
};

export default KeepingComponentsPure;
