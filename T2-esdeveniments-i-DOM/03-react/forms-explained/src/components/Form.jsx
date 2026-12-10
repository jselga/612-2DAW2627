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
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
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
          <label htmlFor="age" className="form-label">
            Edat
          </label>
          <input
            {...register("age",{valueAsNumber:true})}
            type="number"
            id="age"
            className="form-control"
          />
          {errors.age && (
            <div className="text-danger">{errors.age.message}</div>
          )}

          <input
            {...register("accept")}
            type="checkbox"
            id="accept"
            className="form-check-input"
          ></input>
          <label htmlFor="accept" className="form-label">
            Accepto les condicions
          </label>
          {errors.accept && (
            <div className="text-danger">{errors.accept.message}</div>
          )}
        </div>
        <button className="btn btn-primary">Enviar</button>
      </form>
    </>
  );
}

export default Form;
