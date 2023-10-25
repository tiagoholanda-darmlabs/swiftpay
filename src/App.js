import AppRoutes from "./AppRoutes";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import { Provider } from "react-redux";
import { configureRedux } from "./redux/storeConfig.js/store";

const { store } = configureRedux();

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <AppRoutes />
      </Provider>
    </div>
  );
}

export default App;
