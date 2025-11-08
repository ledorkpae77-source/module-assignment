import { add, subtract } from './components/math';

function App() {
  console.log("Addition:", add(10, 5));
  console.log("Subtraction:", subtract(10, 5));
  return <h1>Check your console for math results!</h1>;
}

export default App;
