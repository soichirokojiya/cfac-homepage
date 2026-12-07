import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "法人向けAI相談室の構築・保守 | Common Future & Co. 株式会社",
  description:
    "LINEで24時間相談を受け付けるAI相談室を、企業・団体ごとに構築し、公開後の保守まで提供します。累計14,835通の相談実績がある、大阪弁のキリストAI「じーざす」の仕組みを使います。キャラクター・IP、寺院・教会、企業のEAP、自治体の夜間相談に。",
  alternates: { canonical: "/ai-soudan-room" },
};

const STATS = [
  { label: "累計相談数", value: "14,835", unit: "通", note: "755人・2024年1月〜2026年12月2日" },
  { label: "継続利用", value: "87", unit: "%", note: "2回以上相談した人の割合" },
  { label: "メディア掲載", value: "朝日新聞デジタルほか", unit: "", note: "東洋経済オンライン、PRESIDENT Online、西日本新聞など" },
];

export default function AiSoudanRoomPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors mb-6"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            トップに戻る
          </Link>
          <p className="text-sm text-gray-400 tracking-[0.2em] uppercase mb-3">For Business</p>
          <h1 className="text-2xl md:text-3xl font-bold text-white">法人向けAI相談室の構築・保守</h1>
          <p className="mt-5 text-sm md:text-base text-gray-300 leading-loose">
            LINEで24時間相談を受け付けるAI相談室を、企業・団体ごとに構築し、公開後の保守まで一括で提供します。
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <div className="text-sm text-[#374151] leading-loose">
          <Block title="サービス概要">
            <p>
              当社は、大阪弁で話すキリストAI「じーざす」をLINEで運営しています。この運営で培った仕組みをもとに、導入先のキャラクターや目的に合わせたAI相談室をつくります。
            </p>
          </Block>

          <Block title="運営実績（じーざす）">
            <div className="grid gap-3 sm:grid-cols-3 mb-4">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-md border border-[#e5e7eb] px-4 py-4">
                  <p className="text-xs text-[#6b7280]">{s.label}</p>
                  <p className="mt-1 font-bold text-[#0f172a] leading-snug">
                    <span className={s.unit ? "text-3xl" : "text-base"}>{s.value}</span>
                    {s.unit && <span className="ml-0.5 text-base">{s.unit}</span>}
                  </p>
                  <p className="mt-1 text-xs text-[#6b7280] leading-relaxed">{s.note}</p>
                </div>
              ))}
            </div>
            <p>
              サービスの詳細は
              <a href="https://jesusai.jp/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">じーざす公式サイト</a>
              をご覧ください。
            </p>
          </Block>

          <Block title="提供内容">
            <ul>
              <li>LINE上のAI相談室の構築（友だち追加だけで、24時間相談を受け付け）</li>
              <li>キャラクターやブランドに合わせた人柄と話し方の設計</li>
              <li>相談の記録をまとめた、相談者向けレポートの作成機能（じーざすでは「じーざすからの手紙」として提供中）</li>
              <li>公開後の保守</li>
            </ul>
          </Block>

          <Block title="導入先の例">
            <h3 className="font-bold text-[#1a1a1a] mb-2">キャラクター・IP・著名人、寺院・教会</h3>
            <p>
              VTuber、著名人、キャラクターやIP（作品の権利）を持つ企業、寺院・教会向けに、ファンや信徒が24時間LINEで相談できる窓口をつくります。人柄の設計から構築、公開後の保守まで当社が担当します。
            </p>
            <h3 className="font-bold text-[#1a1a1a] mt-6 mb-2">企業のメンタルヘルス対策、自治体の夜間相談</h3>
            <p>
              産業医や相談窓口への電話をためらう人が、最初に相談できる窓口として使えます。AIが話を聞き、必要に応じて人間の担当者や公的な相談窓口へつなぎます。
            </p>
            <p>
              EAP（従業員支援プログラム）の一次窓口や、自治体の夜間相談窓口として導入できます。人間へつなぐ基準と案内先は、導入先と協議して設計します。なお、AIは医師やカウンセラーの代わりにはなりません。
            </p>
          </Block>

          <Block title="お問い合わせ">
            <p>
              費用と期間は、相談室の規模と要件によって異なります。
              <a href="mailto:info@cfac.co.jp" className="underline underline-offset-4">info@cfac.co.jp</a>
              までお問い合わせください。
            </p>
          </Block>
        </div>
      </main>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-lg font-bold text-[#1a1a1a] mb-4 pb-2 border-b border-[#e5e7eb]">{title}</h2>
      <div className="[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_p]:mb-3">{children}</div>
    </section>
  );
}
