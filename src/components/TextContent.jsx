import { useContext } from "react";
import { LanguageContext } from "../Context/LanguageContext";
function TextContent() {
  const { language } = useContext(LanguageContext);
  return (
    <p className="text">
      {language === "ru"
        ? "Привет! Это переключатель языка с помощью useContext."
        : "Hello! This is a switcher of language with help useContext."}
    </p>
  );
}
export default TextContent;
