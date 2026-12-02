/**
 *
 * @param {{children:import("react").ReactNode,loading:boolean,onClick:()=>void}} props
 * @returns
 */
function Button({ children, loading,onClick }) {
  return (
    <>
      <button
        disabled={loading}
        onClick={onClick}
        type="button"
        className={`btn btn-${loading ? "secondary" : "primary"}`}
      >
        {loading ? "Carregant..." : children}
      </button>
    </>
  );
}

export default Button;
