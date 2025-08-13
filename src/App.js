

function App() {
const element = <h1> Hello world </h1>;

const name = "Amr Adi";

const Style = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    textAlign: "center"
  };

  return (
    <div style={Style} >
    {element}
    <p>Welcome, {name} </p>
    Amr Adi :)
    </div>
  );
}

export default App;
