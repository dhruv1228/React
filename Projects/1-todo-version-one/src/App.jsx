import TodoHeading from "./Components/TodoHeading.jsx"
import Inputs from "./Components/Inputs.jsx"
import Input1 from "./Components/Input1.jsx"
import Input2 from "./Components/Input2.jsx"
import './App.css'

function App()
{
  return (
  <center class="todo-container">
      <TodoHeading />
      <Inputs/>
      <Input1/>
      <Input2/>

  </center>
  );
}

export default App;