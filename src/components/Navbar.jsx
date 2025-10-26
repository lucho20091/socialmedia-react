import { Link } from "react-router-dom";
import * as ROUTES from "../constants/routes";
export default function Navbar() {
  return (
    <nav className="p-4 flex items-center justify-between">
      <Link to={ROUTES.HOME}>Home</Link>
      <Link to={ROUTES.POST}>Post</Link>
      <Link to={ROUTES.PROFILE}>Profile</Link>
      <Link to={ROUTES.SIGN_IN}>Sign In</Link>
    </nav>
  );
}
