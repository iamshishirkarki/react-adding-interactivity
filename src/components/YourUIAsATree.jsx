const Child = () => {
  return <p>I am a child component</p>;
};

const Parent = () => {
  return (
    <div>
      <Child />
      <Child />
    </div>
  );
};

const YourUIAsATree = () => {
  return <Parent />;
};

export default YourUIAsATree;
