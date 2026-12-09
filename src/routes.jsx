import App from './App';
import MarketingAxArticlePage from './pages/MarketingAxArticlePage';
import AdOperationsArticlePage from './pages/AdOperationsArticlePage';
import CostArticlePage from './pages/CostArticlePage';
import ComparisonArticlePage from './pages/ComparisonArticlePage';
import ThreeLevelsArticlePage from './pages/ThreeLevelsArticlePage';
import AxConsultingPage from './pages/AxConsultingPage';
import AdOperationsAxPage from './pages/AdOperationsAxPage';
import ProspectingAxPage from './pages/ProspectingAxPage';
import PublishingAxPage from './pages/PublishingAxPage';
import SalesAxPage from './pages/SalesAxPage';
import LeadGenerationPage from './pages/LeadGenerationPage';
import JimotoAxPage from './pages/JimotoAxPage';
import PrivacyPage from './pages/PrivacyPage';

export const SITE_URL = 'https://ludentz.net';

export const routes = [
  {
    path: '/',
    component: App,
    file: 'index.html',
    seo: {
      title: "LUDENTZ — Let's shape what's next",
      description:
        'LUDENTZは、東京を拠点とするスタジオです。新規事業開発・AXコンサルティング・自社事業の三つの軸で、先端を走ります。',
    },
  },
  {
    path: '/marketing-ax',
    component: MarketingAxArticlePage,
    file: 'marketing-ax/index.html',
    seo: {
      title:
        'マーケティングAXとは？DXとの違い・進め方・費用相場まで【定義と実践ガイド】 | LUDENTZ',
      description:
        'マーケティングAX（AIトランスフォーメーション）とは、マーケティング業務をAI前提に再設計する取り組み。DXとの違い、広告運用など領域別の進め方、3つの実装パターン、費用相場までを支援会社が解説します。',
      canonical: 'https://ludentz.net/marketing-ax/',
    },
    og: {
      kicker: 'KNOWLEDGE',
      lines: ['マーケティングAXとは？', 'DXとの違い・進め方・', '費用相場まで'],
    },
  },
  {
    path: '/marketing-ax/ad-operations',
    component: AdOperationsArticlePage,
    file: 'marketing-ax/ad-operations/index.html',
    seo: {
      title:
        '広告運用AXとは？運用型広告の業務をAI前提に再設計する方法【7領域の実装マップ付き】 | LUDENTZ',
      description:
        '広告運用AXとは、提案資料・入稿・レポーティング・運用改善など運用型広告の業務をAI前提に再設計する取り組み。媒体AI（P-MAX等）との違い、7領域の実装マップ、進め方、よくある失敗までを支援会社が解説します。',
    },
    og: {
      kicker: 'KNOWLEDGE',
      lines: ['広告運用AXとは？', '7領域の実装マップ付き'],
    },
  },
  {
    path: '/marketing-ax/cost',
    component: CostArticlePage,
    file: 'marketing-ax/cost/index.html',
    seo: {
      title:
        'マーケティングAX・広告運用のAI化にかかる費用相場は？支援タイプ別の料金と選び方 | LUDENTZ',
      description:
        'マーケティングAX・広告運用のAI化にかかる費用相場を解説。助言型は月20万円前後〜、伴走型は月50万〜200万円、ツール導入のみは月数万円〜。価格を決める4つの変数と費用対効果の考え方まで、料金を公開するLUDENTZが解説します。',
    },
    og: {
      kicker: 'KNOWLEDGE',
      lines: ['AX支援の費用相場は？', '支援タイプ別の料金と選び方'],
    },
  },
  {
    path: '/marketing-ax/comparison',
    component: ComparisonArticlePage,
    file: 'marketing-ax/comparison/index.html',
    seo: {
      title:
        '広告運用は内製と外注どっちがいい？AI時代の第三の選択肢「AX支援」まで徹底比較 | LUDENTZ',
      description:
        '広告運用の内製・外注それぞれのメリットとデメリットを整理し、AI時代の第三の選択肢「AX支援」まで徹底比較。コスト構造・ノウハウ蓄積・属人化リスクの比較表と、3つの問いでわかる選び方を解説します。',
    },
    og: {
      kicker: 'KNOWLEDGE',
      lines: ['内製 vs 外注 vs AX支援', '広告運用の選び方'],
    },
  },
  {
    path: '/marketing-ax/three-levels',
    component: ThreeLevelsArticlePage,
    file: 'marketing-ax/three-levels/index.html',
    seo: {
      title:
        'AI導入がツール止まりになる理由——業務は「作業・手順・目的」の3段階でAIに渡す【AI委譲の3段階】 | LUDENTZ',
      description:
        '「AIツールを導入したのに業務が変わらない」の原因は、業務を分類せずAIを当てていること。業務は作業・手順・目的の3段階でAIに渡す——①伴走型／②固定ワークフロー／③委任型エージェントの判定基準と実例、組織がこの階段を登る道筋を解説します。',
    },
    og: {
      // OG画像はテキストカードではなく図1（委譲の階段）をそのまま使う
      svgSource: 'public/assets/three-levels/fig1.svg',
    },
  },
  {
    path: '/service/ax-consulting',
    component: AxConsultingPage,
    file: 'service/ax-consulting/index.html',
    og: {
      kicker: 'SERVICE — MARKETING AX',
      lines: ['マーケの業務プロセスを、', 'AI前提に再設計。'],
    },
    seo: {
      title: 'Marketing AX — LUDENTZ',
      description:
        'マーケの業務プロセスを、AI前提に再設計。広告運用・新規開拓・情報発信の実務をAIエージェント化し、現場に定着するまで設計から実装まで伴走します。',
    },
  },
  {
    path: '/service/ad-operations-ax',
    component: AdOperationsAxPage,
    file: 'service/ad-operations-ax/index.html',
    og: {
      kicker: 'MARKETING AX — 広告運用AX',
      lines: ['広告運用の実務を、', 'AIエージェントに。'],
    },
    seo: {
      title: '広告運用AX — LUDENTZ',
      description:
        '提案資料・レポーティング・入稿・運用改善まで、広告運用の実務を7領域でAIエージェント化。人はレビューと承認に集中できる体制へ変えていきます。',
    },
  },
  {
    path: '/service/prospecting-ax',
    component: ProspectingAxPage,
    file: 'service/prospecting-ax/index.html',
    og: {
      kicker: 'MARKETING AX — 新規開拓AX',
      lines: ['新規開拓を、', '止まらない仕組みに。'],
    },
    seo: {
      title: '新規開拓AX — LUDENTZ',
      description:
        'ターゲットリスト作成から文面生成、送信、返信対応まで。新規開拓を一本のパイプラインとして自動化し、人は商談に集中できる体制へ変えていきます。',
    },
  },
  {
    path: '/service/publishing-ax',
    component: PublishingAxPage,
    file: 'service/publishing-ax/index.html',
    og: {
      kicker: 'MARKETING AX — 情報発信AX',
      lines: ['発信を、', '続けられる体制に。'],
    },
    seo: {
      title: '情報発信AX — LUDENTZ',
      description:
        '事例記事・オウンドメディア・社内報まで。素材の集約から初稿生成、配信・多面展開までAIエージェント化し、続けられる発信体制をつくります。',
    },
  },
  {
    path: '/service/sales-ax',
    component: SalesAxPage,
    file: 'service/sales-ax/index.html',
    og: {
      kicker: 'SALES AX — セールスAX',
      lines: ['商談後の仕事を減らし、', '次の一手を早くする。'],
      title: 'セールスAX — LUDENTZ',
      description: '商談後の仕事を減らし、次の一手を早くする。HubSpotを活かした営業プロセスの設計・実装・定着を支援します。',
    },
    seo: {
      title: 'セールスAX｜HubSpotを活かし、商談後業務をAIで支援｜LUDENTZ',
      description:
        '商談後のHubSpot入力、フォローメール、タスク作成、次回準備を、既存のHubSpotとGoogle Workspace等を活かしてAIで支援。営業プロセスの設計から実装・定着まで伴走します。',
      canonical: 'https://ludentz.net/service/sales-ax',
    },
  },
  {
    path: '/service/lead-generation',
    component: LeadGenerationPage,
    file: 'service/lead-generation/index.html',
    og: {
      kicker: 'LEAD GENERATION — リード獲得代行',
      lines: ['狙う相手の設計から、', '商談まで。完全成果報酬。'],
      title: 'リード獲得代行｜LUDENTZ',
      description: '狙う相手の設計から、商談まで。払うのは、成果が出たときだけ。',
    },
    seo: {
      title: 'リード獲得代行｜誰に売るかの設計から商談まで、完全成果報酬｜LUDENTZ',
      description:
        '法人向けに技術やサービスを提供する会社へ。狙う相手の設計からリスト作成、アプローチまでを一貫して担い、商談が生まれたときだけ費用が発生する完全成果報酬のリード獲得代行。',
    },
  },
  {
    path: '/jimoto-ax',
    component: JimotoAxPage,
    file: 'jimoto-ax/index.html',
    og: {
      kicker: 'じもとAX — 地方の中小企業のAIの仕組みづくり',
      lines: ['人を増やさずに、', '回る会社へ。'],
      title: 'じもとAX｜人を増やさずに、回る会社へ。',
      description: '地方の中小企業（従業員10〜50名）向け。営業の記録・受発注・日報の入力と転記を、AIの仕組みに置き換えます。',
    },
    seo: {
      title: 'じもとAX｜人を増やさずに、回る会社へ。地方の中小企業のAIの仕組みづくり',
      description:
        '地方の中小企業（従業員10〜50名）の経営者様へ。営業の記録・受発注・日報の入力と転記を、AIの仕組みに置き換えます。業務診断と試作品は無料。創業者2人が診断から運用まで担当します。',
    },
  },
  {
    path: '/privacy',
    component: PrivacyPage,
    file: 'privacy/index.html',
    seo: {
      title: 'プライバシーポリシー｜LUDENTZ',
      description: 'LUDENTZ株式会社の個人情報保護方針です。',
      canonical: 'https://ludentz.net/privacy',
    },
  },
];

export function canonicalFor(route) {
  if (route.seo?.canonical) return route.seo.canonical;
  return route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
}

// og付きルートのOG画像パス。scripts/og-images.mjs が生成し、prerenderが<head>に差し込む
export function ogImagePathFor(route) {
  if (!route.og) return null;
  return `/assets/og/${route.path.slice(1).replace(/\//g, '-')}.png`;
}

export function findRoute(pathname = '/') {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  return routes.find((route) => route.path === normalizedPath) ?? routes[0];
}
