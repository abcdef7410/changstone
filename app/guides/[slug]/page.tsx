import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "../../lib/site";
import ContactPanel from "../../components/ContactPanel";
import { articles } from "../data";
import { projects } from "../../cases/projects";
import { services } from "../../services/data";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(({slug})=>({slug}));}
async function getArticle(params:Props["params"]){const {slug}=await params;const a=articles.find(item=>item.slug===slug);if(!a)notFound();return a;}
export async function generateMetadata({params}:Props):Promise<Metadata>{const a=await getArticle(params);return pageMetadata(`${a.title}｜常石工程科技`,a.intro,`/guides/${a.slug}`);}
export default async function ArticlePage({params}:Props){const a=await getArticle(params);const project=projects.find(p=>p.slug===a.caseSlug);const label=services.find(s=>`/services/${s.slug}`===a.service)?.title??(a.service==="/gypsum"?"防潮石膏磚隔間工程":"滯洪池與基地排水工程");return <main id="main-content" className="bg-[#f7f9fc] text-slate-900"><article className="mx-auto max-w-4xl px-5 py-12 md:py-16"><Link href="/guides" className="text-sm font-semibold text-[#003b98] underline">工程知識</Link><h1 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">{a.title}</h1><p className="mt-4 text-sm text-slate-600">常石工程科技｜工程發包與估價參考</p><p className="mt-6 text-lg leading-8 text-slate-700">{a.intro}</p>{a.sections.map(([h,p])=><section key={h} className="mt-7 rounded-md border border-[#d9e2f1] bg-white p-6"><h2 className="text-2xl font-bold text-[#003b98]">{h}</h2><p className="mt-3 leading-8 text-slate-700">{p}</p></section>)}{a.sources && <section className="mt-6"><h2 className="font-bold">參考資料</h2>{a.sources.map(s=><a key={s.url} href={s.url} className="mt-3 block text-[#003b98] underline">{s.label}</a>)}</section>}<section className="mt-7 rounded-md border border-[#d9e2f1] bg-white p-6"><h2 className="text-xl font-bold">相關工程服務與案例</h2><div className="mt-4 flex flex-col gap-3"><Link href={a.service} className="font-semibold text-[#003b98] underline">{label}</Link>{project && <Link href={`/cases/${project.slug}`} className="text-[#003b98] underline">施工案例：{project.title}</Link>}{articles.filter(x=>x.slug!==a.slug&&x.service===a.service).map(x=><Link key={x.slug} href={`/guides/${x.slug}`} className="text-[#003b98] underline">{x.title}</Link>)}<Link href="/guides" className="text-[#003b98] underline">返回全部工程知識</Link></div><p className="mt-4 text-sm leading-6 text-slate-600">本文為一般工程評估與詢價參考；實際設計、法規、工法及費用以核定文件、專業評估與現場條件為準。</p></section></article><ContactPanel title="有相關工程需求嗎？"/></main>;}
