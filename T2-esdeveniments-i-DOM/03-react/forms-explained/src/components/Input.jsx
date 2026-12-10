/**
 *
 * @param {{register: object,name: string,type:string,children:import("react").ReactNode,error:string}} props
 * @returns
 */
function Input({register, name, type, children,error }) {
  return (
    <>
      <div className="mb-3">
        <label htmlFor={name} className="form-label">
          {children}
        </label>
        <input
          {...register}
          type={type}
          id={name}
          className="form-control"
        />
        {error && <div className="text-danger" role="alert">{error}</div>}
        {/* {errors.name && <p>{errors.name.message}</p>} */}
      </div>
    </>
  );
}

export default Input;
