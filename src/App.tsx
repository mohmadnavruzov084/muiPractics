import { useState } from "react";
import "./App.css";
import { Button } from "./components/buttons/button";
import { Checkbox } from "./components/checkbox/checkbox";
import Modal from "./components/modal/modal";
import { RadioButton } from "./components/radioButton/radioButton";

function App() {
  const [open, setOpen] = useState(true);
  return (
    <div className="box">
      <Button buttonVariant="primary">Button</Button>
      <Button buttonVariant="secondary">Button</Button>
      <Button buttonVariant="outline">Button</Button>
      <Button buttonVariant="text">Button</Button>

      <Checkbox variant="active" />
      <Checkbox variant="inactive" disabled />
      <RadioButton variant="active" />
      <RadioButton variant="inactive" disabled />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        variant="warning"
        title="Modal Window"
      >
        When you do something noble and beautiful and nobody noticed, do not be
        sad. For the sun every morning is a beautiful spectacle and yet most of
        the audience still sleeps.
      </Modal>
    </div>
  );
}

export default App;
