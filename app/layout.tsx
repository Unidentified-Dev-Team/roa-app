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
];

export const metadata: Metadata = {
  title: "Roawatthanathewa",
  description:
    "ช่วยวางแผนและพัฒนาธุรกิจแบบครบวงจร ตั้งแต่ไอเดีย กลยุทธ์ ระบบงาน",
  keywords: [...thaiKeyword, ...englishKeyword],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showModal = await showModalCookies();
  return (
    <html lang="en" className={`${ibmPlexSansThai.variable} scroll-smooth`}>
      <body className={`antialiased`}>
        <AppRouterCacheProvider>
          <WelcomeModal showModal={showModal} />
          <div>
            <NavBar />
            <Suspense>{children}</Suspense>
            <CustomersFooter />
            <InfoFooter />
          </div>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

async function showModalCookies(): Promise<boolean> {
  const cookieStore = await cookies();
  const hasCookie = cookieStore.has("hideWelcomeModal");
  // The modal should NOT be shown if the hideWelcomeModal cookie exists
  return !hasCookie;
}
