import "./App.css";
import Header from "./components/Header";
import Container from "./components/Container";
import DetailComponent from "./components/DetailComponent";
import ListComponent from "./components/ListComponent";
import { ThemeContextProvider } from "./store/context";

function App() {
  return (
    <>
      <ThemeContextProvider>
        <Header />
        <Container
          listComponent={<ListComponent />}
          detailComponent={<DetailComponent />}
        />
      </ThemeContextProvider>
    </>
  );
}

export default App;
