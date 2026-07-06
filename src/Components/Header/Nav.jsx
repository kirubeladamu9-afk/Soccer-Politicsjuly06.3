import { Link } from 'react-router-dom';

export default function Nav({ setMobileToggle }) {
  return (
    <div className="cs_nav_list_wrapper d-flex align-items-center">
      <ul className="cs_nav_list fw-medium">
        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            መጣጥፎች
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            ፖድካስት
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            ስለ እኛ
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            አግባብ
          </Link>
        </li>
      </ul>
    </div>
  );
}
