import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ContactPanel from "../../components/ContactPanel";
import { pageMetadata, site } from "../../lib/site";
import { services } from "../data";
import { articles } from "../../guides/data";
import { projects } from "../../cases/projects";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return services.map(({slug})=>({slug})); }
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const {slug}=await params;
  const service=services.find(s=>s.slug===slug);
  if (!service) notFound();
  return pageMetadata(`${service.title}｜北北桃竹｜常石工程科技`,service.intro,`/services/${service.slug}`);
}
export default async function ServicePage({params}:Props) {
  const {slug}=await params;
  const service=services.find(s=>s.slug===slug);
  if (!service) notFound();
  const project=projects.find(p=>p.slug===service.caseSlug);
  const photo=project?.photos?.[service.photoIndex];
  const schema={"@context":"https://schema.org","@type":"Service",name:service.title,description:service.intro,url:`${site.url}/services/${service.slug}`,provider:{"@id":`${site.url}/#organization`},areaServed:["臺北市","新北市","桃園市","新竹地區","基隆市"]};
  return <main id="main-content" className="bg-[#f7f9fc] text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <section className="bg-gradient-to-br from-[#003b98] via-[#0757c2] to-[#0b4fb3] px-5 py-14 text-white md:py-20"><div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
      <div><Link href="/#services" className="text-sm underline">服務項目</Link><h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">{service.title}</h1><p className="mt-5 text-lg leading-8">{service.intro}</p><a href="#contact" className="mt-7 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#003b98]">提供圖說與工程詢價</a></div>
      {photo && <figure><div className="relative aspect-[4/3] overflow-hidden rounded-md bg-white/10"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 100vw, 540px" className="object-contain"/></div><figcaption className="mt-2 text-sm">{service.photoNote ?? `相關工程案例：${project?.title}・${photo.caption ?? ""}`}</figcaption></figure>}
    </div></section>
    <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-2">
      <div className="rounded-md border border-[#d9e2f1] bg-white p-6"><h2 className="text-2xl font-bold">施工服務範圍</h2><ul className="mt-4 list-disc space-y-3 pl-5">{service.works.map(w=><li key={w}>{w}</li>)}</ul></div>
      <div className="rounded-md border border-[#d9e2f1] bg-white p-6"><h2 className="text-2xl font-bold">施工合作流程</h2><ol className="mt-4 list-decimal space-y-3 pl-5">{service.steps.map(w=><li key={w}>{w}</li>)}</ol></div>
    </section>
    <section className="mx-auto max-w-6xl px-5 pb-12"><h2 className="mb-5 text-2xl font-bold">常見工程問題</h2>{service.faq.map(([q,a])=><div key={q} className="mb-4 rounded-md border border-[#d9e2f1] bg-white p-6"><h3 className="font-bold">{q}</h3><p className="mt-2 leading-8 text-slate-700">{a}</p></div>)}
      <h2 className="mt-8 text-2xl font-bold">相關案例與工程知識</h2><div className="mt-4 flex flex-col gap-3">{project && <Link className="font-semibold text-[#003b98] underline" href={`/cases/${project.slug}`}>{project.title}</Link>}{articles.filter(a=>service.articleSlugs.includes(a.slug)).map(a=><Link key={a.slug} className="text-[#003b98] underline" href={`/guides/${a.slug}`}>{a.title}</Link>)}<Link href="/#services" className="text-[#003b98] underline">查看全部工程服務</Link></div>
    </section><ContactPanel title={`${service.title}詢價`} description="請提供工程位置、圖說或標單、現場照片及預計施工日期，方便確認合作範圍。"/>
  </main>;
}
