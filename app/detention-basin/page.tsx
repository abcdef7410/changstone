import Image from "next/image";
import Link from "next/link";
import ContactPanel from "../components/ContactPanel";
import { pageMetadata } from "../lib/site";
import type { Metadata } from "next";
import ProjectCards from "../cases/ProjectCards";
import { projects } from "../cases/projects";
import { detentionBasinService } from "../services/data";

export const metadata: Metadata = pageMetadata(
  `${detentionBasinService.title}｜北部地區施工｜常石工程科技`,
  detentionBasinService.intro,
  detentionBasinService.href,
);

const highlights = [
  ["池體與工法", "依設計圖說確認池體形式、材料、基礎與施工方式。"],
  ["進出流配置", "核對進水、出水與溢流設施，並確認管線銜接位置與高程。"],
  ["施工紀錄", "記錄開挖、基礎、池體施作或設備安裝及查驗等工序。"],
  ["檢修維護", "依設計保留可檢查、可清淤及可維護的空間。"],
];

const steps = [
  "核對設計圖說、有效容量、池體形式及進出流配置",
  "現勘確認開挖、地下水、既有管線與施工動線",
  "依選定材料與工法安排開挖、基礎、池體施作或設備安裝",
  "確認進出流設施、接合與回填條件，配合各階段查驗",
  "確認進出流、檢修及清淤空間，整理並交付施工紀錄",
];

export default function DetentionBasinPage() {

  return (
    <div className="bg-[#f7f9fc] text-slate-900">

      <main id="main-content">
        <section className="bg-[#ffffff]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-20">
            <div>
              <p className="mb-5 inline-flex rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-[#003b98]">
                池體工法・進出流配置・檢修維護
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
                {detentionBasinService.title}
              </h1>
              <p className="mb-8 text-lg leading-8 text-slate-600">
                {detentionBasinService.intro}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#gallery"
                  className="inline-flex justify-center rounded-full bg-[#0b4fb3] px-8 py-3 font-semibold text-white shadow-sm hover:bg-[#063f96]"
                >
                  查看工程案例
                </a>
                <a
                  href="https://lin.ee/UqhmIYE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-full border border-[#b8c4d6] px-8 py-3 font-semibold text-slate-900 hover:bg-slate-100"
                >
                  LINE 諮詢
                </a>
              </div>
            </div>
            <Image
              src="/images/detension/civil-project-01/20260528/LINE_ALBUM_2026528-29模板收尾-施作排水管_260531_20.jpg"
              width={1477} height={1108} preload sizes="(max-width: 767px) calc(100vw - 40px), 600px"
              alt="RC滯洪池的模板與預留排水管線施工現場"
              className="h-auto w-full rounded-md"
            />
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mb-10 max-w-3xl">
              <p className="mb-2 font-semibold text-[#003b98]">工程重點</p>
              <h2 className="text-3xl font-bold md:text-4xl">
                滯洪池施工的四個重點。
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-4">
              {highlights.map(([title, text]) => (
                <div key={title} className="rounded-md border border-[#d9e2f1] bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-lg font-bold">{title}</h3>
                  <p className="leading-7 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="site-work" className="bg-blue-50/60 py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="mb-5 text-3xl font-bold">配合工項與相關服務</h2>
            <p className="max-w-3xl text-lg leading-8 text-slate-700">池體工程若需搭配水溝、基地排水或土方，請依圖說一併提供工程範圍，方便確認施工界面。</p>
            <div className="mt-5 flex flex-col gap-3">
              <Link href="/services/drainage" className="font-semibold text-[#003b98] underline underline-offset-4">水溝與基地排水工程</Link>
              <Link href="/services/earthwork" className="font-semibold text-[#003b98] underline underline-offset-4">基地整地與土方工程施工</Link>
              <Link href="/services/soil-water-conservation" className="font-semibold text-[#003b98] underline underline-offset-4">水土保持工程</Link>
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-16 bg-white py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">滯洪池施工案例</h2>
            <ProjectCards projects={projects.filter((project) => ["hsinchu-biomedical", "site-drainage"].includes(project.slug))} />
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="mb-2 font-semibold text-[#003b98]">施工流程</p>
              <h2 className="mb-5 text-3xl font-bold md:text-4xl">
                施工流程清楚，工程品質才有依據。
              </h2>
              <p className="leading-8 text-slate-600">
                從現場條件確認到完工整理，每一階段都依照施工需求安排工序，讓業主能清楚掌握工程進度與施作品質。
              </p>
            </div>
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-md border border-[#d9e2f1] bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b4fb3] font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1 leading-7 text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-3xl font-bold">滯洪池工程詢價常見問題</h2><div className="mt-5 space-y-4"><div className="rounded-md border border-[#d9e2f1] bg-white p-6"><h3 className="font-bold">滯洪池工程如何估價？</h3><p className="mt-2 leading-7 text-slate-700">核對有效容量、池體形式、材料規格、基礎、土方、地下水、進出流設施及檢修需求，再依選定工法與施工條件估價。</p></div><div className="rounded-md border border-[#d9e2f1] bg-white p-6"><h3 className="font-bold">RC與FRP可以直接互換嗎？</h3><p className="mt-2 leading-7 text-slate-700">應依核定圖說、有效容量、載重、抗浮、維護及設計條件評估，不可僅比較設備價格。</p></div></div><div className="mt-6 flex flex-col gap-3"><Link href="/guides/rc-frp-detention" className="font-semibold text-[#003b98] underline underline-offset-4">RC與FRP設施成本及選型比較</Link></div></section>
        <ContactPanel title="需要評估滯洪池工程？" description="請提供工程位置、池體設計圖、數量表與預計工期，方便確認施工範圍及估價需求。" />
      </main>

    </div>
  );
}
