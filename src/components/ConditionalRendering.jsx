import { useState } from 'react';

const Item = ({ name }) => {
  const [isPacked, setIsPacked] = useState(false);

  return (
    <li style={{padding: '10px' }}>
      {name}: {isPacked ? 'Packed' : 'Not packed'}{' '}
      <button onClick={() => setIsPacked(!isPacked)}>Change</button>
    </li>
  );
};

const ConditionalRendering = () => {
  return (
    <ul >
      <Item  name="Laptop" />
      <Item name="Charger" />
    </ul>
  );
};

export default ConditionalRendering;
