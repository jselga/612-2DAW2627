/**
 *
 * @param {{register: object,name: string,children:import("react").ReactNode,error:string}} props
 * @returns
 */

function Checkbox({ register, name, children, error }) {
  return (
    <div>
      <div className="form-check mb-3">
        <input
          {...register}
          type="checkbox"
          id={name}
          className="form-check-input"
        >
    
        </input>
        <label htmlFor={name} className="form-label">
                {children}
        </label>
        {error && (
          <div className="text-danger" role="alert">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkbox;
