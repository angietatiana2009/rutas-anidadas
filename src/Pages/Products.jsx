import { Link, Outlet } from "react-router-dom";
const Products = () => {
  return (
    <div className="products">
      <h2>PRODUCTOS</h2>
      <p>¡Bienvenido a nuestra sección de productos!</p>

      <nav>
        <Link to="male">Male</Link>
        <Link to="female">Female</Link>
      </nav>
      <hr />
      <outlet />
    </div>
  );
};

export default Products;
