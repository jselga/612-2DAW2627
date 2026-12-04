import { useForm } from "react-hook-form";

function Form() {
  const form = useForm();
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(form);
  };
  return (
    <>
      {/* Emmet Abbreviation for react components-> press Tab */}
      {/* form>div.mb-3*2>label.form-label+input#name.form-control */}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Nom
          </label>
          <input type="text" id="name" className="form-control" />
        </div>
        <div className="mb-3">
          <label htmlFor="lastname" className="form-label">
            Cognom
          </label>
          <input type="text" id="lastname" className="form-control" />
        </div>
        <button className="btn btn-primary">Enviar</button>
      </form>
    </>
  );
}

export default Form;
