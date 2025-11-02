import { useContext } from "react";
import { LanguageContext } from "../Context/LanguageContext";
function LanguageSwitcher() {
  const { toggleLanguage, language } = useContext(LanguageContext);
  return (
    <button className="btn" onClick={toggleLanguage}>
      {language === "ru" ? "Switch English" : "Переключить на русский"}
    </button>
  );
}
export default LanguageSwitcher;
