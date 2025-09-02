import { navigation_constants } from "../Constant/Indexx";

export default function Navbar() {
  return (
    <div className="flex justify-center gap-5">
      {navigation_constants.map((item) => (
        <div>
          <a key={item.id} className="text-green-800" href="#">
            {item.title}
          </a>
        </div>
      ))}
    </div>
  );
}
