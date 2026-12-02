function Button({ children, loading }) {
  return (
    <>
      <button
        disabled={loading}
        type="button"
        className={`btn btn-${loading ? "secondary" : "primary"}`}
      >
        {children}
      </button>
    </>
  );
}

export default Button;
