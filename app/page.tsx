import Image from "next/image";

const launchInfoItems = [
  "欢迎添加企业微信咨询",
  "想看产品、酒厂和合作场景，可一对一沟通",
  "企业定制、酒店联名与季节泡酒都可预约",
];

const productScenes = ["日常饮用", "伴手礼", "企业定制", "酒店联名"];

const cultureItems = [
  "七千年求生图腾",
  "苦尽甘来的浙江精神",
  "五代传承的江南野酿",
];

const craftScenes = [
  {
    title: "酒坛",
    image: "/images/brewing-scene.jpg",
    alt: "成排老陶酒坛与窖藏酿造现场",
  },
  {
    title: "山泉",
    image: "/images/kuzhu-forest.jpg",
    alt: "带雾气的江南山林、老树与山野水气",
  },
  {
    title: "发酵",
    image: "/images/brewery/brewery-scene-01.jpg",
    alt: "酒厂庭院里的发酵缸、晒场与酿造空间",
  },
  {
    title: "装坛",
    image: "/images/hero/hero-wine-jar.jpg",
    alt: "洞藏酒窖中的大型陶坛与窖藏空间",
  },
  {
    title: "杨梅青梅",
    image: "/images/yangmei/yangmei-picking-01.jpg",
    alt: "枝头成熟的杨梅果实与季节采摘现场",
  },
  {
    title: "现场泡酒",
    image: "/images/yangmei/qingmei-picking-01.jpg",
    alt: "枝头青梅果实与现场泡酒所用原料",
  },
];

const witnessItems = [
  {
    title: "客户见证",
    desc: "从真实餐桌到老客户复购，先看客户怎么喝、怎么留，更容易理解这杯酒为什么值得继续合作。",
    image: "/images/restaurant/restaurant-display-01.jpg",
    alt: "真实餐桌上的酒瓶陈列与客户用酒现场",
  },
  {
    title: "酒店联名",
    desc: "适合包厢、小宴席和地方餐饮合作，把品牌自然放进真实用酒场景里。",
    image: "/images/restaurant-display.jpg",
    alt: "餐桌、酒柜与餐饮合作场景",
  },
  {
    title: "到厂看酒",
    desc: "先看酒厂、酒坛和窖藏现场，再聊企业定制、联名和后续合作，会更安心。",
    image: "/images/brewery/brewery-scene-01.jpg",
    alt: "酒厂庭院里的酿造现场与到厂看酒场景",
  },
];

const articles = [
  {
    title: "一棵苦槠树，半部江南史",
    category: "苦槠文明",
    href: "/articles/kuzhu-tree-jiangnan-history",
    image: "/images/articles/kuzhu-forest-01.jpg",
    alt: "山雾中的老树、林地与苦槠文明意象",
  },
  {
    title: "天槠酒是什么？",
    category: "酒业知识",
    href: "/articles/tianzhu-wine",
    image: "/images/articles/hero-wine-jar.jpg",
    alt: "洞藏酒窖中的大型陶坛与窖藏空间",
  },
  {
    title: "杨梅酒怎么选，怎么泡才更放心？",
    category: "四季浸泡",
    href: "/articles/yangmei-wine-guide",
    image: "/images/articles/yangmei-picking-01.jpg",
    alt: "枝头成熟杨梅与季节采摘现场",
  },
];

function SectionIntro({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {desc ? <p>{desc}</p> : null}
    </div>
  );
}

function PhotoPanel({
  src,
  alt,
  label,
  priority = false,
}: {
  src: string;
  alt: string;
  label: string;
  priority?: boolean;
}) {
  return (
    <figure className="photo-panel">
      <Image src={src} alt={alt} fill sizes="(max-width: 980px) 100vw, 46vw" priority={priority} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function ScenePhoto({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  return (
    <figure className="scene-photo">
      <Image src={src} alt={alt} fill sizes="(max-width: 620px) 100vw, 33vw" />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-nav">
        <a className="nav-brand" href="#top">
          <span>龙羊酒业｜天槠酒</span>
          <small>天赐槠果，江南野酿</small>
        </a>
        <nav aria-label="主导航">
          {[
            ["首页", "#top"],
            ["品牌与产品", "#products"],
            ["苦槠文明", "#culture"],
            ["酿造现场", "#craft"],
            ["客户见证", "#witness"],
            ["企业微信承接", "#wechat"],
          ].map(([name, href]) => (
            <a href={href} key={name}>
              {name}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">杭州本地五代酿酒传承</p>
            <p className="hero-kicker">真正的好酒，不怕慢。</p>
            <h1>
              <span className="headline-chunk">天赐槠果，</span>
              <span className="headline-chunk">江南野酿</span>
            </h1>
            <p className="hero-subtitle">
              龙羊酒业｜天槠酒，把七千年苦槠记忆、五代酿酒手艺和杭州本地餐桌，收进一杯苦尽甘来的江南野酿。
            </p>
            <div className="hero-tags" aria-label="品牌标签">
              <span>龙羊酒业｜天槠酒</span>
              <span>江南野酿</span>
              <span>杭州本地酒桌</span>
            </div>
            <div className="hero-actions">
              <a className="btn primary" href="#wechat">
                添加企业微信
              </a>
              <a className="btn secondary" href="#wechat">
                预约到厂参观
              </a>
            </div>
          </div>
          <PhotoPanel
            src="/images/brewery/brewery-scene-01.jpg"
            alt="酒厂庭院里的发酵缸与晒场"
            label="酒厂晒场｜发酵缸｜老手艺"
            priority
          />
        </div>
      </section>

      <section className="section brand-product-section" id="products">
        <div className="brand-product-grid">
          <div className="split-copy">
            <SectionIntro
              eyebrow="品牌与产品"
              title="天槠酒是什么？"
              desc="天槠酒是龙羊酒业承袭杭州本地五代酿酒传承，以野生苦槠果入酒做出的江南野酿，适合日常饮用、伴手礼、企业定制和酒店联名。"
            />
            <p className="section-note">
              从河姆渡的天赐槠果，到富阳龙羊的五代传承，它保留了山野果实的微苦回甘，也保留了地方酒该有的真实餐桌感。
            </p>
            <div className="pill-grid">
              {productScenes.map((scene) => (
                <span key={scene}>{scene}</span>
              ))}
            </div>
            <a className="btn primary section-cta" href="#wechat">
              添加企业微信
            </a>
          </div>
          <PhotoPanel
            src="/images/hero/hero-wine-jar.jpg"
            alt="洞藏酒窖中的大型陶坛与窖藏空间"
            label="洞藏陶坛｜慢酿窖藏｜苦尽回甘"
          />
        </div>
      </section>

      <section className="section culture-section" id="culture">
        <div className="culture-simple-grid">
          <PhotoPanel
            src="/images/kuzhu-forest.jpg"
            alt="带雾气的江南山林和老树"
            label="山雾｜老树｜苦槠文明"
          />
          <div className="split-copy">
            <SectionIntro
              eyebrow="苦槠文明"
              title="一棵苦槠树，半部江南史"
              desc="从河姆渡炭化苦槠果、良渚槠纹到今日酒杯，苦槠不是一棵普通的树，而是江南先民的求生记忆与精神隐喻。"
            />
            <div className="culture-list">
              {cultureItems.map((item, index) => (
                <article key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item}</h3>
                </article>
              ))}
            </div>
            <a className="btn secondary section-cta" href="#wechat">
              了解详情
            </a>
          </div>
        </div>
      </section>

      <section className="section craft-section" id="craft">
        <SectionIntro
          eyebrow="酿造现场"
          title="好酒不是讲出来的，是酿出来的"
          desc="从浸泡去壳、晒干研磨到固态发酵、蒸馏窖藏，酒坛、山泉和季节果实一起把好味道慢慢做出来。"
        />
        <div className="craft-grid">
          {craftScenes.map((scene) => (
            <article className="craft-card" key={scene.title}>
              <ScenePhoto src={scene.image} alt={scene.alt} label={scene.title} />
              <h3>{scene.title}</h3>
            </article>
          ))}
        </div>
        <a className="btn primary section-cta" href="#wechat">
          添加企业微信
        </a>
      </section>

      <section className="section witness-section" id="witness">
        <div className="witness-grid">
          <div className="split-copy split-copy-dark">
            <SectionIntro
              eyebrow="客户见证"
              title="好酒不是一时热闹，而是有人一直在喝。"
              desc="客户最终看重的，不只是故事，而是酒厂是否真实、餐桌是否好喝、合作是否省心。"
            />
            <div className="pill-grid compact">
              {["企业定制", "酒店联名", "客户见证", "到厂看酒"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <a className="btn secondary section-cta" href="#wechat">
              深度合作
            </a>
          </div>
          <div className="witness-card-grid">
            {witnessItems.map((item) => (
              <article className="restaurant-card" key={item.title}>
                <ScenePhoto src={item.image} alt={item.alt} label={item.title} />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section institute-section" id="articles">
        <SectionIntro
          eyebrow="更多了解"
          title="更多了解苦槠酒及龙羊酒业"
          desc="这里有三篇短文，方便了解苦槠来路、天槠酒和四季浸泡酒。"
        />
        <div className="article-grid">
          {articles.map((article) => (
            <a className="article-card" href={article.href} key={article.title}>
              <ScenePhoto src={article.image} alt={article.alt} label={article.category} />
              <span>{article.category}</span>
              <h3>{article.title}</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="section wechat-section" id="wechat">
        <div className="split-copy wechat-copy">
          <p className="eyebrow">企业微信承接</p>
          <h2>添加龙羊酒业企业微信</h2>
          <p>想了解产品、聊企业定制、酒店联名，或者约时间到厂看酒，都欢迎先加企业微信慢慢聊。</p>
          <div className="hero-actions">
            <a className="btn primary" href="#wechat">
              添加企业微信
            </a>
            <a className="btn secondary" href="#wechat">
              预约到厂参观
            </a>
          </div>
        </div>
        <div className="wechat-card">
          <div className="qr-placeholder" aria-label="添加龙羊酒业企业微信">
            <span>添加龙羊酒业企业微信</span>
            <small>欢迎扫码咨询</small>
          </div>
          <div className="wechat-services">
            <h3>企业微信名片卡</h3>
            {["产品咨询", "企业定制", "饭店合作", "到厂参观", "杨梅青梅现场泡酒"].map(
              (service) => (
                <span key={service}>{service}</span>
              ),
            )}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>
          <h2>龙羊酒业｜天槠酒</h2>
          <p>天赐槠果，江南野酿</p>
          <p>杭州本地五代酿酒传承｜江南地方文化酒</p>
        </div>
        <div className="footer-links">
          {launchInfoItems.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </footer>
    </main>
  );
}
