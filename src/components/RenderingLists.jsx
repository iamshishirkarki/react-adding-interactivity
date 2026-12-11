const players = [
  { id: 1, name: 'Pedri' },
  { id: 2, name: 'Yamal' },
  { id: 3, name: 'Raphinha' },
  { id: 4, name: 'Gavi' },
];

const RenderingLists = () => {
  return (
    <ul>
      {players.map((player) => (
        <li key={player.id}>{player.name}</li>
      ))}
    </ul>
  );
};

export default RenderingLists;
