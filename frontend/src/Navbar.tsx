import { Link } from "react-router";
import cart from "./assets/shopping-cart.png";

interface NavbarProps {
  count: number;
}

function Navbar({ count }: NavbarProps) {
  return (
    <>
      <header className="flex justify-around font-bold bg-blue-400 m-auto p-5 fixed w-full">
        <p className="text-3xl">Good morning</p>
        <Link to="/checkout" className="relative">
          <img className="w-10" src={cart} alt="shopping cart" />
          <span className="absolute top-2 -right-2 text-2xl">{count}</span>
        </Link>
      </header>
    </>
  );
}

export default Navbar;
