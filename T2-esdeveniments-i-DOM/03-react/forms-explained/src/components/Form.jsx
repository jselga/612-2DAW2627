import { useForm } from "react-hook-form";
import { userSchema } from "../schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "./Input";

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
        <Input
          register={register("name")}
          name="name"
          type="text"
          error={errors.name?.message}
        >
          Nom
        </Input>
        <Input
          register={register("lastname")}
          name="lastname"
          type="text"
          error={errors.lastname?.message}
        >
          Cognom
        </Input>
        <div className="mb-3">
          <label htmlFor="age" className="form-label">
            Edat
          </label>
          <input
            {...register("age", { valueAsNumber: true })}
            type="number"
            id="age"
            className="form-control"
          />
          {errors.age && (
            <div className="text-danger">{errors.age.message}</div>
          )}
        </div>
        <div className="mb-3">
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
