import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router";

import { getAuthSession } from "../../utils/authSession";

function ProtectedRoute() {
  const location = useLocation();
  const session = getAuthSession();

  if (!session) {
    return (
      <Navigate
        to="/signin"
        replace
        state={{
          from: location.pathname,
        }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;