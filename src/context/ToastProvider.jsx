import { useState } from "react";
import ToastContext from "./ToastContext.jsx";

const ToastProvider = ({ children }) => {
  const [message, setMessage] = useState(""); // "" means no popup

  // Any page can call showToast("Saved!")
  const showToast = (text) => {
    setMessage(text);
    // After 3 seconds, hide the popup again
    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ message, showToast }}>
      {children}
    </ToastContext.Provider>
  );
};

export default ToastProvider;