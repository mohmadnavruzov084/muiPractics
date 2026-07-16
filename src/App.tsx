import "./App.css";
import { Button } from "./components/Button";

function App() {
  return (
    <div className="box">
      <Button buttonVariant="primary">Button</Button>
      <Button buttonVariant="secondary">Button</Button>
      <Button buttonVariant="outline">Button</Button>
      <Button buttonVariant="text">Button</Button>
      {/* <Button variant="disabled">Button</Button> */}
    </div>
  );
}

export default App;
