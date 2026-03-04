import { useState } from "react";
import ColorList from "./ColorList";
import Form from "./Form";
import Values from "values.js";
import { toast, ToastContainer } from "react-toastify";
const App = () => {
  const [colors, setColors] = useState(new Values("#f15025").all(10));
  const addColor = (colorVal) => {
    try {
      setColors(new Values(colorVal).all(10));
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  return (
    <>
      <Form addColor={addColor} />
      <ColorList colors={colors} />
      <ToastContainer position="top-center" />
    </>
  );
};
export default App;
