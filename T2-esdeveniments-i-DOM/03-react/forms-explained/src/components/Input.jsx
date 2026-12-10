/**
 *
 * @param {{name: string,type:string,children:import("react").ReactNode}} props
 * @returns
 */
function Input({ name, type, children }) {
  return (
    <>
      <div className="mb-3">
        <label htmlFor={name} className="form-label">
          {children}
        </label>
        <input
          {...register("name")}
          type={type}
          id={name}
          className="form-control"
        />
        {errors.name && <p>{errors.name.message}</p>}
      </div>
    </>
  );
}

export default Input;
