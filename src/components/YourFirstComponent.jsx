const Greeting = () => {
  return <h3>Hello, React!</h3>;
};

const YourFirstComponent = () => {
  return (
    <>
      <Greeting />
      <Greeting />
    </>
  );
};

export default YourFirstComponent;
