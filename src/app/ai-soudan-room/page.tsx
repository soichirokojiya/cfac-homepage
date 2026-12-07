import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "法人向けAI相談室の構築 | Common Future & Co. 株式会社",
  description:
    "大阪弁のキリストAI「じーざす」の仕組みを使い、企業・団体ごとのLINEのAI相談室を構築し、保守まで引き受けます。キャラクターやIPのファン向け相談室、寺院・教会の相談室、従業員の心のケアや自治体の夜間相談の一次窓口に。",
  alternates: { canonical: "/ai-soudan-room" },
};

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
          <h1 className="text-2xl md:text-3xl font-bold text-white">LINEで相談できるAI相談室をつくります</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <div className="text-sm text-[#374151] leading-loose">
          <p className="border-l-4 border-[#0f172a] pl-5 py-1 mb-12 text-base text-[#1a1a1a] font-bold leading-loose">
            当社は、大阪弁で話すキリストAI「じーざす」をLINEで運営しています。この仕組みを使って、企業や団体ごとのAI相談室を構築し、公開後の保守まで引き受けます。
          </p>

          <Block title="じーざすの実績">
            <ul>
              <li>2024年1月から2026年12月2日までに、755人から14,835通の相談が届きました。</li>
              <li>相談した人のうち87%が、2回以上話しています。</li>
              <li>朝日新聞デジタル、東洋経済オンライン、PRESIDENT Online、西日本新聞などに取り上げられました。</li>
            </ul>
            <p>
              サービスの中身は
              <a href="https://jesusai.jp/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">じーざすの公式サイト</a>
              でご覧いただけます。
            </p>
          </Block>

          <Block title="つくれるもの">
            <ul>
              <li>LINEの友だち追加だけで、24時間いつでも相談できるAIの相談室</li>
              <li>キャラクターや導入先に合わせた人柄と話し方の設計。じーざすの大阪弁のように、説教くさくならない口調にもできます</li>
              <li>回答には、Anthropic社の生成AI「Claude」を使います</li>
              <li>相談の記録をまとめた、相談者本人向けのレポート（じーざすでは「じーざすからの手紙」として準備中）</li>
            </ul>
          </Block>

          <Block title="キャラクター・著名人・寺院や教会の方へ">
            <p>
              VTuber、著名人、キャラクターやIP（作品の権利）をお持ちの会社、寺院や教会向けに、ファンや信徒が24時間LINEで相談できるAIをつくります。人柄の設計から構築、公開後の保守まで当社が担当します。
            </p>
          </Block>

          <Block title="企業の心のケア・自治体の夜間相談の方へ">
            <p>
              産業医や相談窓口に、いきなり電話するのはためらう人がいます。AIの相談室は、そうした人が最初に気持ちを話せる場所になります。話を聞いたうえで、必要なときは人間の担当者や公的な相談窓口へつなぎます。
            </p>
            <p>
              従業員の心のケア（EAP：従業員支援プログラム）の入口や、自治体の夜間の相談窓口として導入できます。どんな相談を人間へつなぐか、どの窓口を案内するかは、導入先と決めて組み込みます。AIは医師やカウンセラーの代わりにはなりません。
            </p>
          </Block>

          <Block title="ご相談・お問い合わせ">
            <p>
              費用や期間は、相談室の規模と内容によって変わります。まずはメール（
              <a href="mailto:info@cfac.co.jp" className="underline underline-offset-4">info@cfac.co.jp</a>
              ）でお気軽にご連絡ください。
            </p>
          </Block>
        </div>
      </main>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">{title}</h2>
      <div className="[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_p]:mb-3">{children}</div>
    </section>
  );
}
