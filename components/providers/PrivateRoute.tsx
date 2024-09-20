// PrivateRoute.js
import { useContext } from "react";
import React from "react";
import { AuthContext } from "./AuthProvider";
import LoadingIcon from "../icons/LoadingIcon";
import { useRouter } from "next/navigation";

const PrivateRoute = ({ children }: Readonly<{
    children: React.ReactNode;
}>) => {
    const { loading, user } = useContext(AuthContext)!;
    const router = useRouter()

    console.log(user);
    

    if (loading) {
        return (
            <div className="w-screen h-screen p-52">
                <LoadingIcon />
            </div>
        );
    }

    if (user) {
        // console.log(userRole);

        // console.log(useUserStaticLinkPart(userRole));
        // console.log(location.includes(useUserStaticLinkPart(userRole)));

        // console.log(useUserDashboardLink(userRole));


        // if (location.includes(useUserStaticLinkPart(userRole)))
        return <>{children}</>
        // else
        //   return <Navigate to={useUserDashboardLink(userRole)} />
    }

    return router.push('/signin');
};


export default PrivateRoute;
