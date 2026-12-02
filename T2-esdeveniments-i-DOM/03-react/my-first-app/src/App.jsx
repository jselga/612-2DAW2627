import Card from "./components/Card";
import CardBody from "./components/CardBody";
import List from "./components/List";
/**
 * @param {{body:string}} props
 * @returns {JSX.Element}
 */
function App() {
  // const list = ["Chopper", "Rocket", "Cosmo"];
  const list = [];
  const handleSelect = (el) => {
    console.log("imprimint...", el);
  };
  const content =
    list.length !== 0 ? (
      <List data={list} onSelect={handleSelect} />
    ) : (
      <h5>No hi ha elements per mostrar...</h5>
    );

  return (
    <>
      <Card>
        <CardBody title="Llista Personatges" subtitle="..." text="Tria'n un" />
        {content}
      </Card>
    </>
  );
}
export default App;
