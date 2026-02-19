import { BrowserRouter } from "react-router-dom";
import { Provider } from "./components/ui/provider";
import { Router } from "./router/Router";
import { Toaster } from "./components/ui/toaster";

export const App = () => {
  return (
    <Provider>
      <BrowserRouter>
        <Router />
        <Toaster />
      </BrowserRouter>
    </Provider>
  );
};
