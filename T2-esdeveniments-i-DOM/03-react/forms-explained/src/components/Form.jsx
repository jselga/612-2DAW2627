import { useForm } from "react-hook-form";
import { userSchema } from "../schemas/user";

function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    try {
      const x = userSchema.parse(data);
      console.log(x);
      console.log(data);
      
    } catch (e) {
      console.log(e);
    }
  };

  //   console.log(register("lastname"));

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Nom
          </label>
          <input
            {...register("name")}
            type="text"
            id="name"
            className="form-control"
          />
          {errors.name && <p>{errors.name.message}</p>}
        </div>
        <div className="mb-3">
          <label htmlFor="lastname" className="form-label">
            Cognom
          </label>
          <input
            {...register("lastname")}
            type="text"
            id="lastname"
            className="form-control"
          />
          {errors.lastname && <p>{errors.lastname.message}</p>}
        </div>
        <button className="btn btn-primary">Enviar</button>
      </form>
    </>
  );
}

export default Form;
