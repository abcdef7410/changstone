import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactPanel from "../../components/ContactPanel";
import { pageMetadata, site } from "../../lib/site";

const services = [
  {
    "slug": "landscape",
    "title": "景觀工程與小土木施工",
    "intro": "承接建案、公共空間與廠辦基地的景觀土木工項，配合營造廠及設計團隊的圖說、工期與施工界面。",
    "works": [
      "花台、矮牆及景觀基礎",
      "高壓磚與戶外鋪面",
      "基地整地、回填及施工動線",
      "景觀排水與小型土木設施"
    ],
    "checks": [
      "施工圖、工項數量與界面",
      "基地標高、排水坡度與既有管線",
      "材料規格、進場條件與工期"
    ],
    "faq": [
      [
        "如何提供景觀工程詢價資料？",
        "請提供圖說、工程地點、預計施工日期及標單或數量，便於確認施工範圍。"
      ],
      [
        "能否配合營造廠分包？",
        "可依實際工項、施工界面、現場條件與付款條件討論合作。"
      ]
    ]
  },
  {
    "slug": "drainage",
    "title": "水溝與排水工程",
    "intro": "針對建案、廠區及既有基地的排水需求，提供現況評估、RC水溝與陰井等施工及局部改善。",
    "works": [
      "RC排水溝與陰井",
      "既有水溝修復與銜接",
      "基地排水坡度及集水設施",
      "排水管線配合與土方回填"
    ],
    "checks": [
      "既有及設計標高、排水出口",
      "水溝斷面、長度及管線位置",
      "開挖空間、交通維持與清運條件"
    ],
    "faq": [
      [
        "水溝工程如何估價？",
        "依斷面、長度、開挖與回填、模板鋼筋混凝土、清運及現場限制分項確認。"
      ],
      [
        "積水可以直接加設水溝解決嗎？",
        "需要先確認集水範圍、出口標高、排水能力與現有管線，不能僅憑積水照片決定做法。"
      ]
    ]
  },
  {
    "slug": "soil-water-conservation",
    "title": "水土保持設施與滯洪池施工",
    "intro": "配合核定水保圖說及業主需求，承接滯洪、排水及相關土木設施施工，重視地下工程界面與施工順序。",
    "works": [
      "RC滯洪池及相關土木設施",
      "水保排水溝與集水設施",
      "基礎開挖、回填與周邊復原",
      "配合圖說及查驗紀錄"
    ],
    "checks": [
      "核定圖說、設計容量及施工範圍",
      "地下水、地質與開挖安全條件",
      "出流設施、施工順序與查驗需求"
    ],
    "faq": [
      [
        "RC與FRP滯洪或蓄水設施如何選擇？",
        "需依核定圖說、用途、容量、覆土與載重、抗浮及維護條件評估，不能只比較設備單價。"
      ],
      [
        "水保工程能否直接變更圖說施工？",
        "涉及核定內容或設計變更時，應由相關專業人員確認並依法辦理，施工前需釐清。"
      ]
    ]
  }
];
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) return {};
  return pageMetadata(`${service.title}｜北北桃竹｜常石工程科技`, service.intro, `/services/${slug}`);
}
export default async function ServicePage({params}: Props) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) notFound();
  const schema = {"@context":"https://schema.org","@type":"Service","name":service.title,"description":service.intro,"url":`${site.url}/services/${slug}`,"provider":{"@id":`${site.url}/#organization`},"areaServed":["台北市","新北市","桃園市","新竹地區"]};
  return <main id="main-content" className="bg-[#f7f9fc] text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <section className="bg-gradient-to-br from-[#003b98] to-[#0757c2] px-5 py-16 text-white">
      <div className="mx-auto max-w-5xl"><Link href="/" className="text-sm underline">首頁</Link>
      <p className="mt-6 text-sm font-semibold">營造廠・建設公司・企業業主｜北部工程合作</p>
      <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{service.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8">{service.intro}</p>
      <a href="#contact" className="mt-7 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#003b98]">提供圖說與工程詢價</a></div>
    </section>
    <section className="mx-auto grid max-w-5xl gap-6 px-5 py-12 md:grid-cols-2">
      <div className="rounded-md border border-slate-200 bg-white p-6"><h2 className="text-2xl font-bold">服務工項</h2><ul className="mt-4 list-disc space-y-3 pl-5">{service.works.map(w=><li key={w}>{w}</li>)}</ul></div>
      <div className="rounded-md border border-slate-200 bg-white p-6"><h2 className="text-2xl font-bold">詢價前應確認</h2><ul className="mt-4 list-disc space-y-3 pl-5">{service.checks.map(w=><li key={w}>{w}</li>)}</ul></div>
    </section>
    <section className="mx-auto max-w-5xl px-5 pb-12"><h2 className="mb-5 text-2xl font-bold">常見工程問題</h2>{service.faq.map(([q,a])=><div key={q} className="mb-4 rounded-md border border-slate-200 bg-white p-6"><h3 className="font-bold">{q}</h3><p className="mt-2 leading-7 text-slate-700">{a}</p></div>)}
    <Link className="font-semibold text-[#003b98] underline" href="/cases">查看常石工程案例</Link><div className="mt-5 flex flex-wrap gap-4">{services.filter(s=>s.slug!==slug).map(s=><Link key={s.slug} className="text-[#003b98] underline" href={`/services/${s.slug}`}>{s.title}</Link>)}<Link href="/gypsum" className="text-[#003b98] underline">防潮石膏磚隔間</Link></div></section>
    <ContactPanel title={`${service.title}詢價`} description="請提供工程位置、圖說或標單、現場照片及預計施工日期，方便確認合作範圍。" />
  </main>;
}
