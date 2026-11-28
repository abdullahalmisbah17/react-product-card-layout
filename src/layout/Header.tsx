import { FaShoppingCart } from "react-icons/fa";

export default function Header() {
  return (
    <header className="border-b-2 border-gray-200 py-5">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <a className="font-bold text-2xl" href="#">
            LOGO
          </a>

          <ul className="flex items-center gap-3 font-medium text-lg">
            <li>Home</li>
            <li>About</li>
            <li>Gallery</li>
            <li>Testimonial</li>
            <li>Contact</li>

            <li className="flex items-center text-3xl text-amber-500">
              <FaShoppingCart />
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
