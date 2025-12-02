import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="flex flex-row gap-2">
      <Link to="/products">Products</Link>
    </div>
  );
};

export default Navbar;
