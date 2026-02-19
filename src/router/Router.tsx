import { memo } from "react";
import { Route, Routes } from "react-router-dom";
import { Login } from "../components/pages/Login";
import { homeRoutes } from "./HomeRoutes";
import { Page404 } from "../components/pages/Page404";
import { HeaderLayout } from "../components/templates/HeaderLayout";
import { LoginUserProvider } from "../providers/LoginUserProvider";

export const Router = memo(() => {
  return (
    <LoginUserProvider>
      <Routes>
        <Route index path="/" element={<Login />} />
        <Route path="/home" element={<HeaderLayout />}>
          {homeRoutes.map((route) => {
            return (
              <Route
                key={route.path ?? "index"}
                index={route.index}
                path={route.path}
                element={route.children}
              />
            );
          })}
        </Route>
        <Route path="*" element={<Page404 />}></Route>
      </Routes>
    </LoginUserProvider>
  );
});
