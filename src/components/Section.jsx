const Section = ({ title, children }) => {
  return (
    <section
      style={{
        border: '1px solid #ffffff',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
      }}
    >
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {children}
    </section>
  );
};

export default Section;
