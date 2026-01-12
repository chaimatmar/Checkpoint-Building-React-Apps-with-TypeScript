import Greeting from './Greeting';
import Counter from './Counter';
import './App.css'; 

function App() {
  return (
    <div className="container">
      <h1>TypeScript App</h1>
      <div className="greeting-text">
        <Greeting name="Mohamed" />
      </div>
      <div className="counter-box">
        <Counter />
      </div>
    </div>
  );
}

export default App;