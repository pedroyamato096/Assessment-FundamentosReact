import "./App.css";
import FetchData from "./components/FetchData";
import Main from "./components/Main";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="App">
      <Header>ASSESSMENT: FUNDAMENTOS DE REACT</Header>
      <Main>
        <FetchData />
      </Main>
      <Footer />
    </div>
  );
}
