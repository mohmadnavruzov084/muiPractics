import "./App.css";
import { Button } from "./components/buttons/button";
import { Checkbox } from "./components/checkbox/checkbox";

function App() {
  return (
    <div className="box">
      <Button buttonVariant="primary">Button</Button>
      <Button buttonVariant="secondary">Button</Button>
      <Button buttonVariant="outline">Button</Button>
      <Button buttonVariant="text">Button</Button>

      <Checkbox variant="inactive" />
      <Checkbox variant="active" />
      <Checkbox variant="active" disabled  />
    </div>
  );
}

export default App;
