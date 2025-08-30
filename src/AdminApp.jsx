import App from "./App";
import { useState } from "react";

export default function AdminApp() {
  const [editable, setEditable] = useState(true);

  return <App admin={editable} />;
}
