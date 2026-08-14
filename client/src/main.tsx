import { ChakraProvider } from "@chakra-ui/react";
import React from "react";
import ReactDOM from "react-dom/client";

import { theme } from "./theme";

import { MainApp } from "@/components/app/MainApp";

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <ChakraProvider theme={theme}>
        <MainApp />
      </ChakraProvider>
    </React.StrictMode>,
  );
}
