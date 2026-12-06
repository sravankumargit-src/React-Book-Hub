import { useContext } from "react";
import ToastContext from "../../context/ToastContext.jsx";
import "./Toast.css";

// Shows the popup message when there is one
const Toast = () => {
  const { message } = useContext(ToastContext);

  if (message === "") {
    return null; // nothing to show
  }

  return <div className="toast">{message}</div>;
};

export default Toast;