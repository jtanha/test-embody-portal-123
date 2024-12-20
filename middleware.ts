import { auth } from "@/auth";
import { roleConfig } from "./roleConfig";
import { Roles } from "./components/models/UserModel";

export default auth((req) => {
  const path = req.nextUrl.pathname;

  const isDashPath = path.startsWith("/dash");

  const isAdminPath = path.startsWith("/admin");

  const userRole = req.auth?.user?.role;

  if (!req.auth && isDashPath) {
    const newUrl = new URL("/signin", req.nextUrl.origin);
    return Response.redirect(newUrl);
  }

  // if (!req.auth && isAdminPath) {
  //   const newUrl = new URL("/404", req.nextUrl.origin);
  //   return Response.redirect(newUrl);
  // }

  // Role-based access control for authenticated users
  if (req.auth && isDashPath) {
    const allowedPaths = roleConfig[userRole] || [];
    const isPathAllowed = allowedPaths.some((allowedPath) => {
      // Handle wildcard matching for paths like "/dashboard/results/*"
      if (allowedPath.endsWith("/*")) {
        return path.startsWith(allowedPath.replace("/*", ""));
      }
      return allowedPath === path;
    });

    // If the path is not allowed, redirect to 404
    if (!isPathAllowed && userRole != "admin" && userRole != "faculty") {
      const newUrl = new URL("/404", req.nextUrl.origin);
      return Response.redirect(newUrl);
    }
  }

});
