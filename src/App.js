import "./styles.css";
import Board from "./components/Boards";

export default function App() {
  return (
    <div className="App">
      <h1 style={{ color: "white", fontSize: "40px" }}>
        {" "}
        Cabala of the Nine Chambers{" "}
      </h1>
      <Board />
      <br />
    </div>
  );
}
