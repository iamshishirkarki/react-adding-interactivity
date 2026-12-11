const Avatar = ({ name, size }) => {
  return <p style={{ fontSize: size }}>Hi, {name}</p>;
};

const PassingPropsToAComponent = () => {
  return (
    <>
      <Avatar name="Shishir" size={24} />
      <Avatar name="Messi" size={32} />
    </>
  );
};

export default PassingPropsToAComponent;
