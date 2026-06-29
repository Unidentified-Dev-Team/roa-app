import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// ===== EN =====
import enCommon from "@/locales/en/common.json";
import enContact from "@/locales/en/contact.json";
import enOurworld from "@/locales/en/ourworld.json";
import enConstruction from "@/locales/en/construction.json";
import enConsultant from "@/locales/en/consultant.json";
import enInnovation from "@/locales/en/innovation.json";
import enOrganizer from "@/locales/en/organizer.json";
import enPayment from "@/locales/en/payment.json";
import enWorkcredits from "@/locales/en/workcredits.json";
import enImprovement from "@/locales/en/improvement.json";
import enFuture from "@/locales/en/future.json";
import enHealthanddrink from "@/locales/en/healthanddrink.json";
import enAmaturecourse from "@/locales/en/amaturecourse.json";
import enBeginnercourse from "@/locales/en/beginnercourse.json";
import enAccountandfinancecourse from "@/locales/en/accountandfinancecourse.json";
import enFinancebusiness from "@/locales/en/financeandbusinesscourse.json";
import enIntroSection from "@/locales/en/introSection.json";
import enOurWorldSection from "@/locales/en/ourWorldSection.json";
import enBrochureSection from "@/locales/en/brochureSection.json";
import enValueSection from "@/locales/en/valueSection.json";
import enOurExperience from "@/locales/en/ourExperience.json";
import enOurWorldCarousel from "@/locales/en/ourWorldCarousel.json";
import enNavbar from "@/locales/en/navbar.json";
import enPaymentCompleted from "@/locales/en/paymentCompleted.json";
import enBecomeParter from "@/locales/en/becomepartner.json";

// ===== TH =====
import thCommon from "@/locales/th/common.json";
import thContact from "@/locales/th/contact.json";
import thOurworld from "@/locales/th/ourworld.json";
import thConstruction from "@/locales/th/construction.json";
import thConsultant from "@/locales/th/consultant.json";
import thInnovation from "@/locales/th/innovation.json";
import thOrganizer from "@/locales/th/organizer.json";
import thPayment from "@/locales/th/payment.json";
import thWorkcredits from "@/locales/th/workcredits.json";
import thImprovement from "@/locales/th/improvement.json";
import thFuture from "@/locales/th/future.json";
import thHealthanddrink from "@/locales/th/healthanddrink.json";
import thAmaturecourse from "@/locales/th/amaturecourse.json";
import thBeginnercourse from "@/locales/th/beginnercourse.json";
import thAccountandfinancecourse from "@/locales/th/accountandfinancecourse.json";
import thFinancebusiness from "@/locales/th/financeandbusinesscourse.json";
import thIntroSection from "@/locales/th/introSection.json";
import thOurWorldSection from "@/locales/th/ourWorldSection.json";
import thBrochureSection from "@/locales/th/brochureSection.json";
import thValueSection from "@/locales/th/valueSection.json";
import thOurExperience from "@/locales/th/ourExperience.json";
import thOurWorldCarousel from "@/locales/th/ourWorldCarousel.json";
import thNavbar from "@/locales/th/navbar.json";
import thPaymentCompleted from "@/locales/th/paymentCompleted.json";
import PaymentCompleted from "./components/PaymentCompleted";
import thBecomeParter from "@/locales/th/becomepartner.json";

// ✅ กัน init ซ้ำ
if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: {
        common: enCommon,
        contact: enContact,
        ourworld: enOurworld,
        construction: enConstruction,
        consultant: enConsultant,
        innovation: enInnovation,
        organizer: enOrganizer,
        payment: enPayment,
        workcredits: enWorkcredits,
        improvement: enImprovement,
        future: enFuture,
        healthanddrink: enHealthanddrink,
        amaturecourse: enAmaturecourse,
        beginnercourse: enBeginnercourse,
        accountandfinancecourse: enAccountandfinancecourse,
        financeandbusinesscourse: enFinancebusiness,
        introSection: enIntroSection,
        ourWorldSection: enOurWorldSection,
        brochureSection: enBrochureSection,
        valueSection: enValueSection,
        ourExperience: enOurExperience,
        ourWorldCarousel: enOurWorldCarousel,
        navbar: enNavbar,
        paymentCompleted: enPaymentCompleted,
        becomepartner: enBecomeParter,
      },
      th: {
        common: thCommon,
        contact: thContact,
        ourworld: thOurworld,
        construction: thConstruction,
        consultant: thConsultant,
        innovation: thInnovation,
        organizer: thOrganizer,
        payment: thPayment,
        workcredits: thWorkcredits,
        improvement: thImprovement,
        future: thFuture,
        healthanddrink: thHealthanddrink,
        amaturecourse: thAmaturecourse,
        beginnercourse: thBeginnercourse,
        accountandfinancecourse: thAccountandfinancecourse,
        financeandbusinesscourse: thFinancebusiness,
        introSection: thIntroSection,
        ourWorldSection: thOurWorldSection,
        brochureSection: thBrochureSection,
        valueSection: thValueSection,
        ourExperience: thOurExperience,
        ourWorldCarousel: thOurWorldCarousel,
        navbar: thNavbar,
        paymentCompleted: thPaymentCompleted,
        becomepartner: thBecomeParter,
      },
    },

    lng: "en",
    fallbackLng: "en",

    ns: [
      "common",
      "contact",
      "ourworld",
      "construction",
      "consultant",
      "innovation",
      "organizer",
      "payment",
      "workcredits",
      "improvement",
      "future",
      "healthanddrink",
      "amaturecourse",
      "beginnercourse",
      "accountandfinancecourse",
      "financeandbusinesscourse",
      "becomepartner",
    ],

    defaultNS: "common",

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  });
}

export default i18n;
