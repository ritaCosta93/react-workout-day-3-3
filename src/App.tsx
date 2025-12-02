import { Outlet } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <div className="flex flex-col p-4">
      <Navbar />
      <Outlet></Outlet>
    </div>
  );
};

export default App;
