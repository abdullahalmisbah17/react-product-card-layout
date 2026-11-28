import { FaRegCopyright } from "react-icons/fa";

export default function footer() {
  return (
    <footer className="py-3 border-t border-gray-200 text-center">
      <p className="flex justify-center items-center gap-2">
        <FaRegCopyright />
        <span>copyright All right reserved.</span>
      </p>
    </footer>
  );
}
