import { useForm } from "react-hook-form";
import { userSchema } from "../schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "./Input";
import Checkbox from "./Checkbox";

function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(userSchema) });
  const onSubmit = (data) => {
    console.log(data);
  };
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
        <Input
          register={register("age", { valueAsNumber: true })}
          name="age"
          type="number"
          error={errors.age?.message}
        >
          Edat
        </Input>
        <Checkbox
          register={register("accept")}
          name="accept"
          error={errors.accept?.message}
        >
          Accepto les condicions
        </Checkbox>

        <button className="btn btn-primary">Enviar</button>
      </form>
    </>
  );
}

export default Form;
