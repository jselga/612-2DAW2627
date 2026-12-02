
import Button from "./components/Button";
import Card from "./components/Card";
import CardBody from "./components/CardBody";
import List from "./components/List";
/**
 * @param {{body:string}} props
 * @returns {JSX.Element}
 */
function App() {
  const list = ["Chopper", "Rocket", "Cosmo"];
  // const list = [];
  const handleSelect = (el) => {
    console.log("imprimint...", el);
  };

  return (
    <>
      <Card>
        <CardBody title="Llista Personatges" subtitle="..." text="Tria'n un" />
        {list.length !== 0 && <List data={list} onSelect={handleSelect} />}
       <Button>
        Hola
       </Button>
      </Card>
    </>
  );
}
export default App;
