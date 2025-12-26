import Header from "./components/Header";
import Main from "./components/Main";
import Input from "./components/Input";

import { GlobalPrivder } from "./context/GlobalState";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route index Component={Home} />
          <Route path="/input823" Component={InputPage} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function Home() {
  return (
    <GlobalPrivder>
      <div className="app">
        <Header />
        <Main />
      </div>
    </GlobalPrivder>
  );
}

function InputPage() {
  return (
    <GlobalPrivder>
      <div>
        <Input />
      </div>
    </GlobalPrivder>
  );
}

export default App;
