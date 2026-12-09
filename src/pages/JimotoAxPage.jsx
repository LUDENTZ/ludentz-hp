import { useEffect, useRef, useState } from 'react';
import {
  JIMOTO_AX_BOOKING_URL,
  JIMOTO_AX_EMPLOYEES,
  JIMOTO_AX_REFERRERS,
  JIMOTO_AX_SOURCE,
} from '../config/jimotoAx';
import { trackEvent } from '../lib/analytics';

const DEFAULTS = { lang: 'ja', theme: 'light', intensity: 'normal' };
const ASSETS = '/assets/jimoto-ax';

const toc = [
  ['why', 'なぜ地方なのか'],
  ['demo', 'デモ動画'],
  ['check', 'セルフチェック'],
  ['member', '担当者'],
  ['cases', '仕事のやり方の変化'],
  ['price', '料金'],
  ['flow', '進め方'],
  ['voice', 'お客様の声'],
  ['faq', 'よくある質問'],
];

const heroPeople = [
  {
    photo: 'fv-ohira.webp',
    role: '創業者・代表取締役',
    name: '大平 葵',
    tag: 'マーケ・集客のAX',
    text: 'PR会社を10年経営後、売却。外資系証券会社などの大型案件で、広告運用の実務を担当。いまは自社の業務をAIエージェントで運営。',
  },
  {
    photo: 'fv-kobayashi.webp',
    role: '共同創業者・取締役',
    name: '小林 勇大',
    tag: '営業・管理部門のAX',
    text: '経営コンサルで企業再生を支援。IPO準備で管理部門を管掌し、いまはCRMと営業の仕組みを設計。',
  },
];

const whyReasons = [
  ['一', <>人が足りないぶん、<br />仕組みの効き目が大きい。</>, '採用で埋められない分を、AIの仕組みで埋められます。'],
  ['二', <>長年のやり方が残るぶん、<br />変えた効果が見えやすい。</>, 'FAX、紙の日報、担当者ごとのExcel。置き換えると、浮く時間がはっきり出ます。'],
  ['三', <>作るところまで隣で手伝う<br />相手が、近くに少ない。</>, 'だから私たちは、オンラインを基本に、必要なときは現場に伺います。'],
];

const voices = [
  ['事務', 'voice-office.jpg', '月末は、また残業か…'],
  ['受注', 'voice-order.jpg', 'このFAX、今日中に全部打つの？'],
  ['営業', 'voice-sales.jpg', '日報、帰ってから書くの面倒だな'],
  ['社長', 'voice-president.jpg', 'あの件、誰が担当だったっけ？'],
  ['新人', 'voice-newcomer.jpg', 'これ、誰に聞けばいいんだろう'],
  ['社長', 'voice-president.jpg', '求人を出しても、来ないんだよな'],
];

const checkItems = [
  '月末・月初になると、事務の残業が増える',
  'FAXやメールの注文を、手で打ち直している',
  '日報や報告書に、毎日30分以上かかる',
  '商談の経緯が、担当者の頭の中にしかない',
  '見積の作成は、過去の資料を探すところから始まる',
  '特定の社員に聞かないと進まない仕事がある',
  'Excelへの転記や集計の作業が、毎週ある',
  '社員を募集しても、応募が来ない',
];

function checkResult(count) {
  if (count >= 6) return ['複数の仕事で、時間が消えています', '順番を決めて進めましょう。1つ目の効果が、次の業務の判断材料になります。'];
  if (count >= 3) return ['1業務を変えると、効果が見えやすい状態です', 'いくつかの仕事で時間が消えています。どこから始めるかを、業務診断で一緒に決めましょう。'];
  if (count >= 1) return ['まずは1業務から試すのが向いています', '手間のかかる仕事が絞れています。そこに試作品を当てると、効果が分かりやすくなります。'];
  return ['当てはまるものをタップしてください', '数に合わせて、始め方の目安を出します。'];
}

const members = [
  {
    photo: 'member-ohira.jpg',
    area: '担当領域：マーケティング',
    role: '創業者・代表取締役',
    name: '大平 葵',
    tags: ['PR会社 経営10年', '広告戦略・運用', '集客・問い合わせの実務'],
    bio: 'PRエージェンシーを創業し、10年間経営。その後、運用型広告のコンサルティング会社で広告戦略と運用を担当。上場企業10社以上の新規事業開発を伴走し、2026年にLUDENTZ株式会社を創業。自社の営業・経理・総務などの業務をAIエージェントで運営している。',
  },
  {
    photo: 'member-kobayashi.jpg',
    area: '担当領域：営業・バックオフィス',
    role: '共同創業者・取締役',
    name: '小林 勇大',
    tags: ['CRM・営業の改善', '営業の実務', '管理部門の実務'],
    bio: '経営コンサルティング会社で企業再生と中期経営計画を支援。事業会社2社で複数の新規事業を立ち上げ、IPO準備では管理部門を管掌。上場企業の新規事業開発を伴走し、2026年にLUDENTZ株式会社を共同創業。現在はCRMの設計改善と営業オペレーションの改善を推進している。',
  },
];

const promises = [
  ['01', 'システムを納品したら終わり', '現場で使われるまで一緒に進めます。', 'AIの仕組みを入れたら終わり、にはしません。ご契約後の約3か月のうち、6〜8週間は現場の社員に実際に使ってもらう期間です。使った人の声を聞いて、その場で直します。'],
  ['02', '提案書だけで契約を求める', '契約の前に、試作品をお見せします。', '業務診断のあと、御社の1業務を自動化する仕組みを、試作品（モックアップ）にして無料でお見せします。動きを見てから、進めるかどうかを決めてください。'],
  ['03', '最初から全社に大きく導入する', '1つの業務から始めます。', 'まずは、社員がいちばん時間を取られている業務から。全社に広げるのは、その業務で効果が出てからで十分です。'],
  ['04', '自社では使っていないツールを勧める', '私たち自身が、毎日AIで仕事をしています。', '議事録、提案書、請求の確認。私たちが自社の仕事で使い、効果があったやり方だけを御社に持ち込みます。'],
  ['05', '見積をもらうまで金額が分からない', '料金を先にお見せします。', '業務診断と試作品は0円、AIの仕組みづくりは月50万円×3か月（月払い）。ほかにかかるのは、御社でご契約いただくAIツールの利用料です。2業務目からは、内容に合わせてお見積りします。'],
];

const cases = [
  {
    area: '営業',
    from: '「帰ってから日報」から、',
    to: '「話したら記録が残る」へ。',
    before: [['person', '商談'], ['doc', '手書きメモ'], ['person', '帰社して日報']],
    beforeText: ['商談の経緯は担当者の頭の中', '帰社してから日報を30分'],
    after: [['mic', '商談を録画'], ['ai', 'AIが内容を把握'], ['db', '台帳・ToDo・予定']],
    afterText: ['商談の内容から、次にやることを洗い出す', '台帳・担当者のToDo・カレンダーまで自動で入る'],
  },
  {
    area: '受発注・事務',
    from: '「注文書を見て打ち直す」から、',
    to: '「確認して承認するだけ」へ。',
    before: [['doc', 'FAXで注文'], ['person', '見ながら手入力'], ['db', '販売管理']],
    beforeText: ['FAXの注文を一件ずつ手入力', '月末は請求と入金の突き合わせで残業'],
    after: [['doc', 'FAXで注文'], ['ai', 'AIが読み取り入力'], ['person', '人は確認だけ']],
    afterText: ['AIが読み取って入力済み。人は確認だけ', '合わない箇所だけを人が見る'],
  },
  {
    area: '現場の報告',
    from: '「報告書は夜に書く」から、',
    to: '「その場で話して終わり」へ。',
    before: [['person', '現場で作業'], ['doc', '戻って報告書'], ['person', '上長がExcel集計']],
    beforeText: ['戻ってから報告書を作成', '上長は集計のためにExcelを開く'],
    after: [['mic', 'スマホに話す'], ['ai', 'AIが日報に整形'], ['db', '集計と報告まで']],
    afterText: ['スマホに話すと日報ができる', '集計と上長への報告まで済む'],
  },
  {
    area: '見積',
    from: '「過去の見積を探して一から作る」から、',
    to: '「下書きを確認して出す」へ。',
    before: [['doc', '見積の依頼'], ['person', '過去の見積を探す'], ['person', '一から作成']],
    beforeText: ['過去の見積や単価表をフォルダから探す', '担当者によって金額や書き方がばらつく'],
    after: [['doc', '見積の依頼'], ['ai', 'AIが下書きを作成'], ['person', '確認して送付']],
    afterText: ['AIが過去の見積と単価表から下書きを作る', '人は金額と条件を確かめて出すだけ'],
  },
];

const flow = [
  [1, '業務診断', '無料', '初回はオンラインで1時間ほどお話を伺い、時間を取られている業務を洗い出します。業務の数に合わせて、必要ならもう1回伺います。', true],
  [2, '方針と試作品', '無料', 'どこから変えるかを提案し、1業務を自動化する仕組みの試作品（モックアップ）をお見せします。', true],
  [3, '現場で詳しく確認', 'ご契約後・2週間ほど', '実際の帳票や担当者の動きを見て、今の業務を詳しく確かめ、細部を決めます。', false],
  [4, '仕組みを入れる', '2〜3週間', 'AIの仕組みを作り、現場で使える形に整えます。', false],
  [5, '試しに使いながら直す', '6〜8週間', '現場の社員に実際に使ってもらい、使った人の声を聞いて直します。', false],
  [6, '運用と改善', '継続', '定例で使われ方を見て、小さな改修を続けます。夜間・休日を除き、ご連絡には当日中にお返事します。', false],
];

const storyAfter = [
  '商談の議事録が、顧客・案件に自動でひもづく',
  '入力項目を必要最低限に絞り込み、案件ステータス更新の工数を削減',
  '営業担当者ごとの実績と取り組みを可視化し、受注率の向上につなげる',
];

const storyBefore = [
  '商談の議事録が顧客・案件とつながっておらず、経緯を追えない',
  '入力項目が多く、案件ステータスの更新に手間がかかる',
  '営業担当者ごとの実績や取り組みが見えない',
];

const faqs = [
  ['社内にITに詳しい人がいません。', 'お客様の多くがそうです。普段のExcelやLINE、メールの延長で使える形にし、使い方の説明も私たちが行います。'],
  ['社内の情報が外に漏れませんか。', '入力した内容をAIの学習に使わない、法人向けの契約・設定のサービスだけを使います。データは原則として御社が契約しているGoogle WorkspaceやMicrosoft 365などの中で扱い、私たちが触れる範囲と権限は必要最小限にします。ご希望があれば、業務診断の前に秘密保持契約（NDA）を結びます。契約が終わったら、お預かりしたデータは削除します。'],
  ['当日は何を準備すればいいですか。', '準備はいりません。普段の仕事の流れを口頭で伺います。手間のかかっている帳票や画面があれば、見せていただくと話が早く進みます。'],
  ['社長以外も参加していいですか。', 'はい。実際にその業務を担当している方にも同席いただくと、より具体的な診断ができます。'],
  ['試作品を見て、契約しなくてもいいですか。', 'はい。費用もかかりません。合わなければ、そこで終わりで構いません。'],
  ['遠方でも対応してもらえますか。', '全国対応しています。打ち合わせは基本的にオンラインで行い、ご契約後の現場確認には伺います。訪問時の交通費は別途いただきます。'],
  ['補助金は使えますか。', '使える制度は時期によって変わります。業務診断の際に、その時点で対象になりそうな制度があるかをお伝えします。'],
];

const SEND_ERROR = '送信に失敗しました。時間をおいて、もう一度お試しください。';
const INITIAL_FORM = { company: '', name: '', email: '', phone: '', employees: '', industry: '', referrer: '', hp: '' };

function Logo({ large = false }) {
  return (
    <span className={'jx-logo' + (large ? ' jx-logo--large' : '')}>
      <span className="jx-logo-name">じもと<i>AX</i></span>
      <span className="jx-logo-by">by <i>LUDENTZ</i></span>
    </span>
  );
}

function Label({ ja, en, yellow = false, big = false }) {
  return (
    <div className={'jx-label' + (yellow ? ' jx-label--yellow' : '') + (big ? ' jx-label--big' : '')}>
      <b>{en}</b>
      <span>{ja}</span>
    </div>
  );
}

function BookCta({ cta, className = '', children = '無料の業務診断を予約する' }) {
  return <a className={'jx-cta' + (className ? ' ' + className : '')} href="#form" data-cta={cta}>{children}</a>;
}

const stepIcons = {
  person: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  doc: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h7M9 16h7" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  ai: <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />,
  db: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3" /></>,
};

function Steps({ steps, after = false }) {
  return (
    <div className={'jx-steps' + (after ? ' jx-steps--after' : '')}>
      {steps.map(([type, label], index) => (
        <span style={{ display: 'contents' }} key={label}>
          {index > 0 && <span className="jx-step-arrow" aria-hidden="true">▶</span>}
          <div className={'jx-step' + (type === 'ai' ? ' jx-step--ai' : '')}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              {stepIcons[type]}
            </svg>
            <span>{label}</span>
          </div>
        </span>
      ))}
    </div>
  );
}

function CaseCard({ item }) {
  return (
    <div className="jx-case">
      <div className="jx-case-area">{item.area}</div>
      <h3>{item.from}<br />{item.to}</h3>
      <div className="jx-case-before">
        <b>BEFORE</b>
        <Steps steps={item.before} />
        <s>{item.beforeText[0]}</s><br /><s>{item.beforeText[1]}</s>
      </div>
      <div className="jx-case-arrow" aria-hidden="true">▼</div>
      <div className="jx-case-after">
        <b>AFTER</b>
        <Steps steps={item.after} after />
        {item.afterText[0]}<br />{item.afterText[1]}
      </div>
    </div>
  );
}

const heroTasks = ['FAXの打ち直し', '日報', '見積', '月末の転記'];

function HeroCta() {
  return (
    <>
      <BookCta cta="hero" />
      <p className="jx-hero-free">業務診断と試作品まで<b>0円</b>・オンライン1時間</p>
      <a className="jx-hero-demo-link" href="#demo" data-cta="hero-demo">まずは実際の画面で見る（1分）</a>
    </>
  );
}

function Hero({ variant }) {
  const eyebrow = <p className="jx-hero-for"><span>地方の中小企業（従業員10〜50名）の経営者様へ</span></p>;
  const title = <h1 className="jx-h1">採れないなら、<br /><span className="jx-mk">仕組みで回す。</span></h1>;

  // A：余白で見せる。言葉とボタンだけを上に置き、2人は小さく添える
  if (variant === 'a') {
    return (
      <section className="jx-hero jx-hero--a">
        {eyebrow}
        {title}
        <p className="jx-hero-lead">御社でいちばん時間を取られている仕事を、<br /><b>AIの仕組みに置き換えます。</b></p>
        <p className="jx-hero-tasks">{heroTasks.join('　/　')}</p>
        <HeroCta />
        <div className="jx-hero-duo">
          {heroPeople.map((person) => (
            <div className="jx-hero-duo-person" key={person.name}>
              <img src={`${ASSETS}/${person.photo}`} alt={person.name} width="512" height="512" />
              <div><small>{person.role}</small><b>{person.name}</b><span>{person.tag}</span></div>
            </div>
          ))}
          <p>診断から運用まで、創業者のこの2人が担当します。</p>
        </div>
      </section>
    );
  }

  // B：人で見せる。2人の写真を大きく並べ、その上に言葉を置く
  if (variant === 'b') {
    return (
      <section className="jx-hero jx-hero--b">
        <div className="jx-hero-b-copy">
          {eyebrow}
          {title}
          <p className="jx-hero-lead">御社でいちばん時間を取られている仕事を、<br /><b>AIの仕組みに置き換えます。</b></p>
        </div>
        <div className="jx-hero-b-photos">
          {heroPeople.map((person) => (
            <figure key={person.name}>
              <img src={`${ASSETS}/${person.photo}`} alt={person.name} width="512" height="512" />
              <figcaption><small>{person.role}</small><b>{person.name}</b><span>{person.tag}</span></figcaption>
            </figure>
          ))}
        </div>
        <p className="jx-hero-b-band">診断から運用まで、創業者のこの2人が担当します。</p>
        <div className="jx-hero-b-cta"><HeroCta /></div>
      </section>
    );
  }

  // C：変化で見せる。いまの仕事 → AIの仕組み、を1行の図にする
  return (
    <section className="jx-hero jx-hero--c">
      {eyebrow}
      {title}
      <div className="jx-hero-flow">
        <div className="jx-hero-flow-from"><small>いま、人がやっている</small>{heroTasks.map((task) => <span key={task}>{task}</span>)}</div>
        <div className="jx-hero-flow-arrow" aria-hidden="true">→</div>
        <div className="jx-hero-flow-to"><small>これからは</small><b>AIの<br />仕組み</b></div>
      </div>
      <p className="jx-hero-lead">御社でいちばん時間を取られている仕事から始めます。</p>
      <HeroCta />
      <div className="jx-hero-duo">
        {heroPeople.map((person) => (
          <div className="jx-hero-duo-person" key={person.name}>
            <img src={`${ASSETS}/${person.photo}`} alt={person.name} width="512" height="512" />
            <div><small>{person.role}</small><b>{person.name}</b><span>{person.tag}</span></div>
          </div>
        ))}
        <p>診断から運用まで、創業者のこの2人が担当します。</p>
      </div>
    </section>
  );
}

export default function JimotoAxPage() {
  const [checks, setChecks] = useState(() => checkItems.map(() => false));
  const [form, setForm] = useState(INITIAL_FORM);
  // null のあいだは、セルフチェックで選んだ項目をそのまま困りごと欄に入れる
  const [concernEdit, setConcernEdit] = useState(null);
  const [status, setStatus] = useState('idle');
  const formStarted = useRef(false);
  // FVの比較用（?fv=a|b|c）。採用案が決まったら1つに絞る
  const [fv, setFv] = useState('a');
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('fv');
    if (['a', 'b', 'c'].includes(v)) setFv(v);
  }, []);
  const [barHidden, setBarHidden] = useState(true);

  useEffect(() => {
    document.body.dataset.lang = DEFAULTS.lang;
    document.body.classList.toggle('dark', DEFAULTS.theme === 'dark');
    document.body.classList.add(`intensity-${DEFAULTS.intensity}`);
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      const target = event.target.closest?.('[data-cta]');
      if (target) trackEvent('jimoto_ax_cta_click', { cta: target.getAttribute('data-cta') });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // スマホの固定バー：ファーストビューを過ぎたら出し、フォームでは隠す
  useEffect(() => {
    const hero = document.querySelector('.jx-hero');
    const formSection = document.getElementById('form');
    if (!hero || !formSection || !('IntersectionObserver' in window)) return undefined;
    let heroVisible = true;
    let formVisible = false;
    const update = () => setBarHidden(heroVisible || formVisible);
    const heroObserver = new IntersectionObserver((entries) => { heroVisible = entries[0].isIntersecting; update(); });
    const formObserver = new IntersectionObserver((entries) => { formVisible = entries[0].isIntersecting; update(); });
    heroObserver.observe(hero);
    formObserver.observe(formSection);
    return () => { heroObserver.disconnect(); formObserver.disconnect(); };
  }, []);

  const count = checks.filter(Boolean).length;
  const [resultTitle, resultText] = checkResult(count);
  const picked = checkItems.filter((_, index) => checks[index]).join('\n');
  const concern = concernEdit !== null ? concernEdit : picked;

  const toggleCheck = (index) => (event) => {
    setChecks((current) => current.map((value, i) => (i === index ? event.target.checked : value)));
  };
  const setField = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const noteFormStart = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent('jimoto_ax_form_start', { checked: count });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const r = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, concern, source: JIMOTO_AX_SOURCE }),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      trackEvent('generate_lead', { form: 'jimoto-ax', checked: count });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const sending = status === 'sending';

  return (
    <div className="jx-page">
      <aside className="jx-side jx-side--left">
        <div><Logo large /></div>
        <div>
          <p className="jx-side-for">従業員10〜50名の会社の、AIの仕組みづくり</p>
          <p className="jx-side-catch">人を増やさずに、<br />回る会社へ。</p>
          <nav className="jx-toc" aria-label="このページの目次">
            <div className="jx-toc-head"><b>目次</b><span>このページの内容</span></div>
            <div className="jx-toc-list">
              {toc.map(([id, label], index) => (
                <a href={`#${id}`} key={id}><span>{String(index + 1).padStart(2, '0')}</span>{label}</a>
              ))}
            </div>
          </nav>
        </div>
        <div className="jx-side-copy">© LUDENTZ Inc.</div>
      </aside>

      <main className="jx-main">
        <div className="jx-topbar">
          <Logo />
          <a className="jx-topbar-btn" href="#form" data-cta="topbar">無料診断を予約</a>
        </div>

        <Hero variant={fv} />

        <section className="jx-why" id="why">
          <Label big ja="なぜ地方なのか" en="WHY LOCAL" />
          <div className="jx-why-box">
            <p className="jx-why-vertical">地方が好きで、<br />この仕事をしています。</p>
            <div className="jx-why-body">
              <div className="jx-why-tag">私たちのこと</div>
              <p className="jx-why-story">民芸が好きで、よく各地の<br />産地を回っています。<br />地方で生まれ育った<br />メンバーもいます。<br />その土地で続いてきた仕事が、<br />人が減っても続いていくように。</p>
              <p className="jx-why-lead">そして、人が足りない地方の会社こそ、<span className="jx-mk">AIで変わる余地が大きい</span><span className="jx-nowrap">と考えています。</span></p>
              <ul className="jx-why-list">
                {whyReasons.map(([no, title, body]) => (
                  <li key={no}><span>{no}</span><div><b>{title}</b><small>{body}</small></div></li>
                ))}
              </ul>
              <p className="jx-why-sign">LUDENTZ　大平・小林</p>
            </div>
          </div>
        </section>

        <section className="jx-demo" id="demo">
          <Label ja="デモ動画" en="DEMO" yellow />
          <h2 className="jx-h2 jx-h2--small">説明より先に、<br />動くものを見てください。</h2>
          <p className="jx-demo-lead">営業の記録を例にお見せします。商談の録画を取り込み、内容を読み取り、顧客台帳・担当者のToDo・カレンダーまで自動で反映する。その流れを、実際の画面で1分でお見せします。</p>
          <video src={`${ASSETS}/demo.mp4`} poster={`${ASSETS}/demo-poster.jpg`} controls playsInline preload="none" />
          <BookCta cta="demo" />
          <p className="jx-demo-note">フォーム送信後、空いている日時を選べます</p>
        </section>

        <section className="jx-problem">
          <Label ja="よくある困りごと" en="PROBLEM" />
          <h2 className="jx-h2 jx-h2--small">社内から、<br />こんな声が聞こえませんか。</h2>
          {voices.map(([who, img, text], index) => (
            <div className={'jx-voice' + (index % 2 ? ' jx-voice--rev' : '')} key={text}>
              <div className="jx-voice-who"><img src={`${ASSETS}/${img}`} alt="" loading="lazy" width="56" height="56" /><span>{who}</span></div>
              <div className="jx-voice-text">{text}</div>
            </div>
          ))}
          <p className="jx-problem-close">人を採れば解決する。<br />でも、採れない。<br />だから、AIで<span className="jx-mk">仕事のやり方</span>を変えます。</p>
        </section>

        <section className="jx-check" id="check">
          <Label ja="セルフチェック" en="SELF CHECK" />
          <h2 className="jx-h2">いくつ当てはまりますか。</h2>
          <p className="jx-check-hint">タップして選んでください。</p>
          {checkItems.map((text, index) => (
            <label className={'jx-check-item' + (checks[index] ? ' is-on' : '')} key={text}>
              <input type="checkbox" checked={checks[index]} onChange={toggleCheck(index)} />
              {text}
            </label>
          ))}
          <div className="jx-check-result" aria-live="polite">
            <div className="jx-check-count">当てはまった数　{count} / {checkItems.length}</div>
            <div className="jx-check-title">{resultTitle}</div>
            <div className="jx-check-text">{resultText}</div>
            <BookCta cta="check" className="jx-cta--flat">この内容で無料診断を予約する</BookCta>
          </div>
        </section>

        <section className="jx-member" id="member">
          <Label ja="担当者" en="MEMBER" yellow />
          <h2 className="jx-h2">実際に手を動かすのは、<br /><span className="jx-mk--orange">創業者のこの2人</span>です。</h2>
          <p className="jx-member-lead">話を聞いた本人が、そのまま設計して作ります。<br />営業担当と作る人が別、ということはありません。</p>
          <div className="jx-member-cards">
            {members.map((member) => (
              <div className="jx-member-card" key={member.name}>
                <div className="jx-member-head">
                  <img src={`${ASSETS}/${member.photo}`} alt={member.name} loading="lazy" width="128" height="160" />
                  <div className="jx-member-info">
                    <div className="jx-member-area">{member.area}</div>
                    <div className="jx-member-role">{member.role}</div>
                    <div className="jx-member-name">{member.name}</div>
                    <div>{member.tags.map((tag) => <span className="jx-member-tag" key={tag}>{tag}</span>)}</div>
                  </div>
                </div>
                <p className="jx-member-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="jx-way">
          <Label ja="私たちの決めごと" en="OUR WAY" />
          <h2 className="jx-h2">実務をやってきたから、<br /><span className="jx-mk">こう進めます。</span></h2>
          <div className="jx-way-list">
            {promises.map(([no, usual, so, body]) => (
              <div className="jx-way-item" key={no}>
                <div className="jx-way-no">{no}</div>
                <div>
                  <div className="jx-way-usual">よくあるのは… <s>{usual}</s></div>
                  <div className="jx-way-so">私たちは、<span className="jx-mk">{so}</span></div>
                  <p className="jx-way-body">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="jx-band">
          <p>試作品を見てから、<br />進めるかどうかを決めてください。</p>
          <BookCta cta="band" />
        </section>

        <section className="jx-cases" id="cases">
          <Label ja="変わること" en="BEFORE / AFTER" />
          <h2 className="jx-h2">仕事のやり方は、<br />こう変わります。</h2>
          <div className="jx-cases-list">
            {cases.slice(0, 2).map((item) => <CaseCard item={item} key={item.area} />)}
            <details className="jx-cases-more">
              <summary data-cta="cases-more">ほかの業務も見る（現場の報告・見積）</summary>
              {cases.slice(2).map((item) => <CaseCard item={item} key={item.area} />)}
            </details>
          </div>
        </section>

        <section className="jx-price" id="price">
          <Label ja="料金" en="PRICE" />
          <h2 className="jx-h2">料金は、先にお見せします。</h2>
          <div className="jx-price-box">
            <div className="jx-price-name">業務診断と試作品</div>
            <div className="jx-price-amount is-free">0円</div>
            <div className="jx-price-desc">試作品は、1業務を自動化する仕組みのモックアップです。ここで終わっても費用はかかりません。</div>
          </div>
          <div className="jx-price-box">
            <div className="jx-price-name">仕組みを入れる（約3か月）</div>
            <div className="jx-price-amount">月50万円<small>×3か月</small></div>
            <div className="jx-price-desc">現場の詳しい確認（2週間ほど）、仕組みづくり（2〜3週間）、試しに使う期間の改修（6〜8週間）まで。お支払いは月ごとです。2業務目からは、内容に合わせてお見積りします。</div>
          </div>
          <div className="jx-price-box" style={{ marginBottom: 0 }}>
            <div className="jx-price-name">運用と改善</div>
            <div className="jx-price-amount">月7万円<small>〜</small></div>
            <div className="jx-price-desc">2週に1回の定例と月2時間の改修。改修を月6時間に増やしたプランは月12万円。どちらも夜間・休日を除き、当日中にお返事します。改修が月の時間を多少超えても、柔軟に対応します。</div>
          </div>
          <p className="jx-price-note">※価格はすべて税別です。AIツールの利用料は別途かかり、御社でご契約いただきます。</p>
          <div className="jx-compare">
            <div className="jx-compare-title">比べるなら、1人を採用して育てる場合です。</div>
            <div className="jx-compare-cols">
              <div><b>人を採用する</b>・募集しても来るとは限らない<br />・仕事を覚えるまで時間がかかる<br />・辞めると、また一から</div>
              <div className="is-us"><b>仕組みを入れる</b>・費用と期間が先に分かる<br />・約3か月で現場に定着させる<br />・担当者が替わっても残る</div>
            </div>
          </div>
        </section>

        <section className="jx-flow" id="flow">
          <Label ja="進め方" en="FLOW" />
          <h2 className="jx-h2 jx-h2--small">話を聞いて、動くものを見せて、現場で回るまで。</h2>
          {flow.map(([no, title, tag, body, free]) => (
            <div className={'jx-flow-item' + (free ? ' is-free' : '')} key={no}>
              <div className="jx-flow-rail"><div className="jx-flow-dot">{no}</div><div className="jx-flow-line" /></div>
              <div className="jx-flow-body">
                <div className="jx-flow-title">{title}<span>{tag}</span></div>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="jx-story-sec" id="voice">
          <Label big ja="お客様の声" en="VOICE" />
          <div className="jx-story">
            <div className="jx-story-head">
              <div className="jx-story-meta">BtoBサービス業・売上10億円未満／営業の記録と顧客管理</div>
              <h3>商談の記録が、<br /><span className="jx-mk">探さなくても案件に残る</span>ように。</h3>
            </div>
            <div className="jx-story-after">
              <div className="jx-story-badge">AFTER</div>
              <ul className="jx-story-list">{storyAfter.map((text) => <li key={text}><b>○</b><span>{text}</span></li>)}</ul>
            </div>
            <div className="jx-story-before">
              <div className="jx-story-badge jx-story-badge--grey">BEFORE（導入前）</div>
              <ul className="jx-story-list">{storyBefore.map((text) => <li key={text}><b>×</b><span>{text}</span></li>)}</ul>
            </div>
            <div className="jx-story-quote">
              <div className="jx-story-quote-inner">
                <div className="jx-story-who">
                  <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#1E3D32" /><circle cx="24" cy="19" r="8" fill="#FAFAF7" /><path d="M9 40c2.5-7.5 8.5-11 15-11s12.5 3.5 15 11" fill="#FAFAF7" /></svg>
                  <div><b>営業責任者さま</b><small>BtoBサービス業・売上10億円未満</small></div>
                </div>
                <p><i>“</i>顧客管理のツールは入れていたものの、項目が多くて更新が追いつかず、案件の状況は結局担当者に聞くしかありませんでした。商談の議事録もツールとは別の場所にあり、過去の経緯をさかのぼるのに時間がかかっていました。</p>
                <p>今は議事録が自動で顧客・案件にひもづき、入力する項目も必要なものだけになったので、ステータスの更新が負担ではなくなりました。担当者ごとの実績や動きも同じ画面で見られるので、営業会議では数字の確認より、次に何をするかの話に時間を使えています。</p>
                <p>設定を変えるだけでなく、営業の流れや会議の進め方まで一緒に考えてもらえたのが大きかったです。<i>”</i></p>
              </div>
            </div>
          </div>
        </section>

        <section className="jx-faq" id="faq">
          <Label big ja="よくある質問" en="FAQ" />
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary><span>Q.</span> {question}</summary>
              <p><b>A.</b> {answer}</p>
            </details>
          ))}
        </section>

        <section className="jx-form-sec" id="form">
          <p className="jx-form-pre">全国対応・初回はオンラインで1時間ほど・費用はかかりません</p>
          <h2>無料の業務診断を予約する</h2>
          <p className="jx-form-sub">送信後、空いている日時を選んで予約できます</p>
          <div className="jx-form-who">
            <div className="jx-form-faces">
              <img src={`${ASSETS}/member-ohira.jpg`} alt="大平" loading="lazy" width="56" height="56" />
              <img src={`${ASSETS}/member-kobayashi.jpg`} alt="小林" loading="lazy" width="56" height="56" />
            </div>
            <p>当日は1時間ほど、普段の仕事の流れを伺います。<br /><span>合わなければ、そこで終わりで構いません。</span></p>
          </div>
          <div className="jx-form-know">
            <div className="jx-form-know-tag">診断で分かること</div>
            <ul>
              <li><span>01</span>時間を取られている業務の洗い出し</li>
              <li><span>02</span>どの業務から変えるとよいかの方針</li>
              <li><span>03</span>無料で試作品にする1業務の候補</li>
            </ul>
          </div>
          <p className="jx-form-more">業務の数に合わせて、必要ならもう1回お話を伺います。</p>

          {status === 'sent' ? (
            <div className="jx-done" role="status">
              <div className="jx-done-title">お申し込みを受け付けました</div>
              <p>続けて、下のボタンから空いている日時をお選びください。合う日時がない場合は、そのままで構いません。1営業日以内に、こちらから候補日をメールでお送りします。</p>
              <a className="jx-cta" href={JIMOTO_AX_BOOKING_URL} target="_blank" rel="noopener" data-cta="booking">診断の日時を選ぶ</a>
            </div>
          ) : (
            <form className="jx-form" onSubmit={submit} onFocus={noteFormStart}>
              <div className="jx-form-step">連絡先を入力（60秒ほど）</div>
              <label className="jx-field"><span>会社名<span className="jx-req">必須</span></span><input type="text" name="company" autoComplete="organization" required placeholder="例：株式会社〇〇建材" value={form.company} onChange={setField('company')} disabled={sending} /></label>
              <label className="jx-field"><span>氏名<span className="jx-req">必須</span></span><input type="text" name="name" autoComplete="name" required placeholder="例：山田 太郎" value={form.name} onChange={setField('name')} disabled={sending} /></label>
              <label className="jx-field"><span>メールアドレス<span className="jx-req">必須</span></span><input type="email" name="email" autoComplete="email" required placeholder="例：yamada@example.co.jp" value={form.email} onChange={setField('email')} disabled={sending} /></label>
              <label className="jx-field"><span>電話番号<span className="jx-req">必須</span></span><input type="tel" name="phone" autoComplete="tel" required placeholder="例：026-000-0000" value={form.phone} onChange={setField('phone')} disabled={sending} /></label>
              <label className="jx-field">
                <span>従業員数<span className="jx-req">必須</span></span>
                <select name="employees" required value={form.employees} onChange={setField('employees')} disabled={sending}>
                  <option value="">選択してください</option>
                  {JIMOTO_AX_EMPLOYEES.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="jx-field"><span>業種<span className="jx-opt">任意</span></span><input type="text" name="industry" placeholder="例：建材の卸売" maxLength={200} value={form.industry} onChange={setField('industry')} disabled={sending} /></label>
              <label className="jx-field">
                <span>一番困っていること<span className="jx-opt">任意</span></span>
                <textarea name="concern" rows="3" maxLength={2000} placeholder="例：FAXの注文を毎日2時間かけて入力している" value={concern} onChange={(event) => setConcernEdit(event.target.value)} disabled={sending} />
                <span className="jx-field-hint">セルフチェックで選んだ項目が入ります。書き換えても大丈夫です。</span>
              </label>
              <label className="jx-field">
                <span>じもとAXを知ったきっかけ<span className="jx-opt">任意</span></span>
                <select name="referrer" value={form.referrer} onChange={setField('referrer')} disabled={sending}>
                  <option value="">選択してください</option>
                  {JIMOTO_AX_REFERRERS.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <input className="jx-hp" type="text" name="company_website" value={form.hp} onChange={setField('hp')} tabIndex="-1" autoComplete="off" aria-hidden="true" />
              {status === 'error' && <p className="jx-form-error" role="alert">{SEND_ERROR}</p>}
              <button className="jx-cta" type="submit" data-cta="form-submit" disabled={sending}>
                {sending ? '送信中…' : <>申し込んで、日時を選ぶ<small>費用はかかりません</small></>}
              </button>
              <p className="jx-form-privacy">送信により、<a href="/privacy" target="_blank" rel="noopener">プライバシーポリシー</a>に同意したものとみなします。</p>
            </form>
          )}

          <div className="jx-form-after">
            <div className="jx-form-after-title">申し込みのあと</div>
            <ul>
              <li><b>1</b>送信後の画面で、空いている日時を選んで予約します</li>
              <li><b>2</b>予約が確定すると、オンライン会議のリンクをメールでお送りします</li>
              <li><b>3</b>当日は1時間ほど。後日、診断の結果と方針をお伝えします</li>
            </ul>
          </div>
        </section>

        <footer className="jx-footer">じもとAXは株式会社LUDENTZのサービスです。<br />© LUDENTZ Inc.　<a href="/privacy" target="_blank" rel="noopener">プライバシーポリシー</a></footer>

        <div className={'jx-mbar' + (barHidden ? ' is-hidden' : '')}>
          <span>無料・<br />オンライン1時間</span>
          <BookCta cta="sticky" className="jx-cta--flat" />
        </div>
      </main>

      <aside className="jx-side jx-side--right">
        <div className="jx-side-card">
          <p className="jx-side-card-pre">初回オンライン1時間ほど・費用0円</p>
          <p className="jx-side-card-title">まずは無料の<br />業務診断から</p>
          <div className="jx-side-card-faces">
            <img src={`${ASSETS}/member-ohira.jpg`} alt="大平" width="68" height="68" />
            <img src={`${ASSETS}/member-kobayashi.jpg`} alt="小林" width="68" height="68" />
          </div>
          <p className="jx-side-card-text">普段の仕事の流れを伺います。<br />合わなければ、そこで終わりで構いません。</p>
          <BookCta cta="side" />
          <a className="jx-side-card-demo" href="#demo" data-cta="side-demo">まずは実際の画面で見る（1分）</a>
        </div>
      </aside>
    </div>
  );
}
