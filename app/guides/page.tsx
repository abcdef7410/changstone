import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../lib/site";
import ContactPanel from "../components/ContactPanel";
import { articles } from "./data";
export const metadata: Metadata=pageMetadata("工程知識與估價指南｜常石工程科技","景觀小土木、滯洪池、排水、水保、土方、石膏磚及特殊工程的發包與估價重點。","/guides");
export default function Guides(){return <main id="main-content" className="bg-[#f7f9fc] text-slate-900"><section className="bg-gradient-to-br from-[#003b98] via-[#0757c2] to-[#0b4fb3] px-5 py-14 text-white"><div className="mx-auto max-w-6xl"><h1 className="text-4xl font-bold md:text-5xl">工程知識與估價指南</h1><p className="mt-4 text-lg leading-8">提供業主、營造廠及設計團隊工程發包前可參考的施工與詢價重點。</p></div></section><section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-2">{articles.map(a=><Link key={a.slug} href={`/guides/${a.slug}`} className="rounded-md border border-[#d9e2f1] bg-white p-6"><h2 className="text-xl font-bold text-[#003b98]">{a.title}</h2><p className="mt-3 leading-7 text-slate-700">{a.intro}</p><span className="mt-4 inline-block font-semibold text-[#003b98]">閱讀文章</span></Link>)}</section><ContactPanel/></main>;}
