import {
  Navigate,
  Outlet,
} from "react-router";

import { getAuthSession } from "../../utils/authSession";

function PublicRoute() {
  const session = getAuthSession();

  if (session) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return <Outlet />;
}

export default PublicRoute;