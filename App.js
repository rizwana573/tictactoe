import ReactDOM from "react-dom/client";
import Game from "./src/components/Game"
import "./style.css";


const App = () => {
    return (
        <Game />
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);