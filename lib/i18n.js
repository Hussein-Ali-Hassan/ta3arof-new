import ar from "../data";
import en from "../data.en";

export const LOCALES = ["ar", "en"];

export const strings = {
  ar: {
    dir: "rtl",
    title: "حين نتعارف...ماذا نسأل؟",
    description: "مجموعة من الأسئلة المساعدة في مرحلة التعارف",
    intro: (
      <>
        فيما يلي مجموعة من الأسئلة المساعدة في مرحلة التعارف, مأخوذة من كتاب
        &quot;نصفي الاخر&quot; للكاتب محسن عباس ولدي.
        <br /> ترجمة السيد عباس نورالدين
      </>
    ),
    hint: "اضغط على القسم للاطلاع على الأسئلة",
    switchTo: "en",
    switchLabel: "English",
    switchAria: "Read in English",
    data: ar,
  },
  en: {
    dir: "ltr",
    title: "Getting to know each other... what should we ask?",
    description: "Questions to help in the getting-to-know-each-other stage before marriage",
    intro: (
      <>
        These questions help in the getting-to-know-each-other stage before
        marriage. They are taken from the book &quot;My Other Half&quot;
        (نصفي الآخر) by Mohsen Abbas-Validi.
        <br /> Arabic translation by Sayyed Abbas Nouruddine; English from the
        Arabic edition.
      </>
    ),
    hint: "Tap a section to see its questions",
    switchTo: "ar",
    switchLabel: "عربي",
    switchAria: "اقرأ بالعربية",
    data: en,
  },
};

export const t = (locale) => strings[locale] || strings.ar;
