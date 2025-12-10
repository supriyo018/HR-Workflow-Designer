import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

import "./mocks/browser";

createRoot(document.getElementById("root")!).render(<App />);
