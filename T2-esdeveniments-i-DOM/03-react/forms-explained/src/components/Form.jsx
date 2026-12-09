import { useForm } from "react-hook-form";
import { userSchema } from "../schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";

function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(userSchema) });
  const onSubmit = (data) => {
    console.log(data);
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
