import type { Metadata } from "next";
import "./globals.css";
import "./enhancements.css";
import "./revisions.css";
import "./flow-refinement.css";
import "./flow-original.css";
import "./cover-bigthink.css";
import "./flow-exact-original.css";
import "./logo-principles.css";
import "./profile-framework.css";
import "./template-library.css";

export const metadata: Metadata = {
  title: "精力管理徐老师｜品牌视觉工作台",
  description: "Human Energy Management 品牌、视频字幕、Concept Card、栏目与封面视觉规范。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
