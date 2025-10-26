import { Link } from "react-router-dom";
import * as ROUTES from "../constants/routes";
import { useAuth } from "../contexts/auth-context";
export default function Navbar() {
  const { user, signOut, loading } = useAuth();
  console.log(user);
  console.log(loading);
  return (
    <nav className="p-4 flex items-center justify-between">
      <Link to={ROUTES.HOME}>Home</Link>
      <Link to={ROUTES.POST}>Post</Link>
      <Link to={`/profile/${user?.id}`}>Profile</Link>
      {user ? (
        <Link to={ROUTES.SIGN_IN} onClick={signOut}>
          Sign Out
        </Link>
      ) : (
        <Link to={ROUTES.SIGN_IN}>Sign In</Link>
      )}
    </nav>
  );
}
