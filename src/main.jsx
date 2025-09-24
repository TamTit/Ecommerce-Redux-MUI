//File lấy điểm khởi động (entry point) của ứng dụng React. 
// Nó lấy cái <div id="root"></div> trong  public/index.html và render toàn bộ React App 

//Render App vào #root, bọc thêm Provider + Router
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App";
import store from "./store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

