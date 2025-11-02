import "./App.css";
import { LanguageProvider } from "./Context/LanguageContext";
import LanguageSwitcher from "./components/LagnuageSwitcher";
import TextContent from "./components/TextContent";
function App() {
  return (
    <LanguageProvider>
      <div className="container">
        <h1>Language Context Demo</h1>
        <LanguageSwitcher />
        <TextContent />
      </div>
    </LanguageProvider>
  );
}

export default App;
