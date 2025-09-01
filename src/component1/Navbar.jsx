import { navigation_constants } from "../Constant/Indexx";
import NAVIGATION_STYLES from "../Constant/Style";

export default function Navbar() {
  return (
    <div>
      {navigation_constants.map((item) => (
        <div>
          <a key={item.id} className={`${NAVIGATION_STYLES.LAYOUT}`} href="#">
            {item.title}
          </a>
        </div>
      ))}
    </div>
  );
}
