import { Link } from 'react-router-dom';

export default function Nav({ setMobileToggle }) {
  return (
    <div className="cs_nav_list_wrapper d-flex align-items-center">
      <ul className="cs_nav_list fw-medium">
        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            Home
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            About
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            Features
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            Blog
          </Link>
        </li>

        <li>
          <Link to="" onClick={() => setMobileToggle(false)}>
            Contact
          </Link>
        </li>
      </ul>
    </div>
  );
}
