import "./globals.css";
import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { NavBar } from "@/components/header/navbar";
import { CustomersFooter } from "@/components/footer/customersFooter";
import { InfoFooter } from "@/components/footer/infoFooter";
import { Suspense } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { cookies } from "next/headers";
import { WelcomeModal } from "@/components/WelcomeModal";
import I18nProvider from "@/components/I18nProvider";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-sans-thai",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
});

const englishKeyword: string[] = [
  "business management",
  "accounting",
  "business financial",
  "business development",
  "cost control",
  "market validation",
  "s curve progress",
  "roa",
  "roawatthanathewa",
  "4P marketing",
  "4C marketing",
  "4E marketing",
  "KPI",
  "SOP",
  "ERP",
  "enterprise resource planning",
  "website development",
  "Roa",
  "ROA",
  "ROa",
  "rOA",
  "Roa.com",
  "roa.co.th",
];
const thaiKeyword: string[] = [
  "ที่ปรึกษาด้านบัญชี",
  "ที่ปรึกษาด้านการเงิน",
  "ที่ปรึกษาด้านธุรกิจ",
  "การเงิน",
  "การตลาด",
  "ที่ปรึกษา",
  "รายงานภาษี",
  "การทดสอบตลาด",
  "วิเคราะห์ธุรกิจ",
  "วางแผนการขาย",
  "ต้นทุน",
  "กำไร",
  "การบริหารและจัดการ",
  "โรจน์ วัฒนเทวา จำกัด",
  "นวัตกรรมด้านสื่อโฆษณา",
  "นวัตกรรมด้านการแพทย์",
  "นวัตกรรมด้านหุ่นยนต์",
  "นวัตกรรมพัฒนาด้านการเกษตรและสิ่งแวดล้อม",
  "ช่วยวางแผนและพัฒนาธุรกิจ",
  "กลยุทธ์การตลาด",
  "รายงานงบประมาณ",
  "งบประมาณ",
  "ปัญหาการลงทุน",
  "ปัญหาทางธุรกิจ",
  "ช่องทางการเข้าถึงลูกค้า",
  "วางแผนการเงิน",
  "วางแผนกลยุทธ์ด้านภาษี",
  "คำปรึกษาด้านภาษี",
  "ที่ปรึกษาด้านภาษี",
  "คอร์สการเงิน",
  "คอร์สการบัญชี",
  "คอร์สธุรกิจ",
  "สอนการปิดงบ",
  "สอนภาษี",
  "วงเงินสินเชื่อ TT",
  "วงเงินสินเชื่อ TR",
  "วงเงินสินเชื่อ LC",
  "วงเงินสินเชื่อ BG",
  "วงเงินสินเชื่อ BL",
  "วงเงินสินเชื่อ OD",
  "วงเงินสินเชื่อ LG",
  "สอนงบทดลอง",
  "รายละเอียดประกอบงบทดลอง",
  "สอนกำไรขาดทุน",
  "รับทำเว็บไซต์",
  "ทำเว็บไซต์",
  "รับทำเว็บ",
  "วิธีการทำบัญชี",
  "ติวบัญชี",
  "หาคนทำบัญชี",
  "รับทำบัญชีครบวงจร",
  "วางแผนภาษี",
  "โปรแกรมการทำบัญชี",
  "สอบบัญชี",
  "ภาษีสำหรับผู้ประกอบการ",
  "ภาษีอากร",
  "คอร์สบัญชีส่วนตัว",
  "บริษัทบัญชี",
  "การตลาดออนไลน์",
  "การบัญชีพื้นฐาน",
  "เรียนบัญชี",
  "นักวิเคราะห์การเงิน",
  "สำนักงานบัญชี",
  "สอบถามเกี่ยวกับบัญชี",
  "นักบัญชีอิสระ",
  "การบัญชีสำหรับผู้ประกอบการ",
  "รับทำรายรับรายจ่าย",
  "ปรึกษาบัญชีออนไลน์",
  "ปรึกษาบัญชีรายบุคคล",
  "ปรึกษาบัญชีตัวต่อตัว",
  "ตรวจสอบภาษี",
  "วางแผนการเงิน",
  "ธุรกิจการเงิน",
  "ภาษีเงินได้นิติบุคคล",
  "ช่วยบริหารจัดการธุรกิจร้านอาหารให้คุณครบวงจร",
  "ช่วยบริหารจัดการธุรกิจร้านอาหารให้ประสบความสำเร็จ",
  "ช่วยจัดการวางระบบให้เป็นไปตามมาตรฐานสากล",
  "ช่วยวาง operation การทำงานในระยะยาว",
  "วางระบบ QSCA",
  "ให้คำปรึกษาร้านอาหารทุกประเภท",
  "เราให้คำปรึกษาในทุกๆ เรื่อง",
  "ให้คำปรึกษาเริ่มต้นในการทำธุรกิจเกี่ยวกับร้านอาหาร",
  "ให้คำปรึกษาวางแผนโครงสร้างระบบธุรกิจร้านอาหาร",
  "ให้คำปรึกษาโครงสร้างร้านอาหาร",
  "ให้คำปรึกษาโครงสร้างครัว",
  "ให้คำปรึกษาการจัดการภายในร้าน",
  "วางแผนนโยบายร่วมกับเจ้าของ",
  "ให้คำปรึกษาเรื่องพนักงาน",
  "ให้คำปรึกษา Training Staff",
  "ให้คำปรึกษาจัดการการแจกจ่ายงานหน้าที่รับผิดชอบ",
  "ให้คำปรึกษาสร้างมาตรฐานการบริการ",
  "ให้คำปรึกษาดูแล Workflow",
  "ให้คำปรึกษาจัดการแก้ไขปัญหา",
  "ให้คำปรึกษาพัฒนาร้าน",
  "จัดหาบุคลากร และวางระบบตามตำแหน่งที่ต้องการ",
  "รายละเอียดที่ปรึกษาร้านอาหารด้าน operation",
  "จัดหาพนักงาน และบุคลากรตามตำแหน่งงานที่ต้องการ",
  "จัดวางตำแหน่ง และกำหนดหน้าที่ของแต่ละตำแหน่ง",
  "วางระบบการทำงานของแต่ละตำแหน่งในแต่ละวัน",
  "จัดทำระบบการทำงานภายในร้าน",
  "Paperwork ระบบการทำงานตามหน้าที่",
  "จัดทำสูตรมาตรฐานของที่ร้าน",
  "จัดทำระบบควบคุม stock และการสั่งของ",
  "จัดทำระบบการบริการมาตรฐานสำหรับบริการ",
  "จัดทำกฎระเบียบมาตรฐานสำหรับภายในองค์กร",
  "จัดทำระบบ Report ภายในร้าน",
  "จัดทำแบบประเมินผลพนักงาน",
  "จัดทำ Skill Level สำหรับพนักงาน",
  "จัดทำ Open Time และ Close Time สำหรับพนักงานแต่ละตำแหน่ง",
  "จัดทำ check list ภายในร้านทุกจุด",
  "จัด Training และอบรมพนักงานในทุกส่วนงาน",
  "จัด Training และอบรมพนักงานเรื่องการบริการ",
  "จัด Training และอบรมพนักงานครัว",
  "จัด Training และอบรมพนักงานให้เข้าใจเรื่องธุรกิจร้านอาหาร",
  "วางแนวทางและแผนการด้าน Operation ภายในร้านให้เป็นไปตามที่เจ้าของร้านต้องการ",
  "ภาษีบุคคลธรรมดา",
  "VAT บุคคลธรรมดา",
  "ยื่นภาษีบุคคลธรรมดา",
  "บ.โรจน์",
  "บ.โรจ",
  "บริษัทโรจน์",
  "บริษัทโรจ",
  "บริษัท ROA",
  "บริษัท roa",
];

export const metadata: Metadata = {
  title: "Roawatthanathewa",
  description:
    "ช่วยวางแผนและพัฒนาธุรกิจแบบครบวงจร ตั้งแต่ไอเดีย กลยุทธ์ ระบบงาน",
  keywords: [...thaiKeyword, ...englishKeyword],
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>; // ✅ FIX
}) {
  const { locale } = await params; // ✅ FIX (ต้อง await)

  const showModal = await showModalCookies();

  return (
    <html lang={locale} className={`${ibmPlexSansThai.variable} scroll-smooth`}>
      <body className="antialiased">
        <AppRouterCacheProvider>
          {/* ✅ i18n handler */}
          <I18nProvider locale={locale}>
            <WelcomeModal showModal={showModal} />

            <NavBar />

            <Suspense>{children}</Suspense>

            <CustomersFooter />
            <InfoFooter />
          </I18nProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

async function showModalCookies(): Promise<boolean> {
  const cookieStore = await cookies();
  const hasCookie = cookieStore.has("hideWelcomeModal");
  return !hasCookie;
}
