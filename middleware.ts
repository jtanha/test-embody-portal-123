import { auth } from "@/auth"

export default auth((req) => {
    const path = req.nextUrl.pathname
    const isDashPath = path.startsWith("/dashboard")

    const isAdminPath = path.startsWith("/admin")

    const userRole = req.auth?.user?.role

    if (!req.auth && isDashPath) {
        const newUrl = new URL("/signin", req.nextUrl.origin)
        return Response.redirect(newUrl)
    }

    if (!req.auth && isAdminPath) {
        const newUrl = new URL("/404", req.nextUrl.origin)
        return Response.redirect(newUrl)
    }

    if (userRole != "admin" && isAdminPath) {
        const newUrl = new URL("/404", req.nextUrl.origin)
        return Response.redirect(newUrl)
    }

})