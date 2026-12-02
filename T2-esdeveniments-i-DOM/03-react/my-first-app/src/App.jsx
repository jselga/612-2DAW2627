import Card from "./components/Card";
import CardBody from "./components/CardBody";
import List from "./components/List";
/**
 * @param {{body:string}} props
 * @returns {JSX.Element}
 */
function App() {
  const list = ["Chopper", "Rocket", "Cosmo"];
  const handleSelect = (el) => {
    console.log("imprimint...", el);
  };
  return (
    <>
      <Card>
        {"" && "string buit"}
        {/* {"hola món" && "string hola món"} */}
        {undefined && "string indefinit"}
        {0 && "nombre 0"}
        <CardBody title="Llista Personatges" subtitle="..." text="Tria'n un" />
        <List data={list} onSelect={handleSelect} />
      </Card>
    </>
  );
}
export default App;
