import './App.css';
import Button from './component/Button';
import Form from './component/UI/Form';
import Card from './component/UI/Card';
import Counter from './component/UI/Counter';
import List from './component/UI/List';


export default function App() {
  return (
    <div>
      <h1>Jerome</h1>
      <Counter />
      <Button />
      <Form />
      <List />
      <Card
        name="Jerome" 
        description="an aspiring web developer" 
      />
    </div>
  );
}

