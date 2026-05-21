/**
 * 文件说明：该文件实现江南野酿研究所三篇静态文章详情页。
 * 功能说明：提供文章头图、文中插图、底部 CTA 图，并在静态导出阶段生成固定路径。
 *
 * 结构概览：
 * 第一部分：导入依赖与文章数据
 * 第二部分：静态参数与元信息
 * 第三部分：文章页面渲染
 */
import Image from "next/image";
import { notFound } from "next/navigation";

const articleMap = {
  "kuzhu-tree-jiangnan-history": {
    title: "一棵苦槠树，半部江南史",
    category: "苦槠文明",
    hero: "/images/articles/kuzhu-forest-01.jpg",
    inline: "/images/articles/hero-wine-jar.jpg",
    cta: "/images/restaurant/boss-delivery-01.jpg",
    alt: "山雾中的老树、林地与江南山野现场",
    intro:
      "苦槠在江南不只是一棵树。河姆渡先民靠它度过饥荒，良渚人把它放进器物与建筑里，到了今天，它又在天槠酒里变成一杯能喝到的江南记忆。",
    sections: [
      {
        title: "为什么一棵苦槠树能讲半部江南史",
        body: "从七千年前河姆渡遗址里的炭化苦槠果，到良渚文化中反复出现的苦槠木与槠纹，苦槠一直和江南先民的生计、器物与精神世界连在一起。它的微苦与回甘，也正好对应浙江人肯熬、能做、少说多做的气质。",
      },
      {
        title: "从苦槠树到天槠酒",
        body: "龙羊酒业把这份山野记忆接回到现实酒杯里。富阳洞桥一带的五代酿酒传承，把野生苦槠果、陶坛窖藏和慢工艺留了下来，让“苦尽甘来”不只是一个说法，而是一口就能懂的味道。",
      },
    ],
  },
  "tianzhu-wine": {
    title: "天槠酒是什么？",
    category: "酒业知识",
    hero: "/images/hero/hero-wine-jar.jpg",
    inline: "/images/brewery/brewery-scene-01.jpg",
    cta: "/images/restaurant/boss-delivery-01.jpg",
    alt: "洞藏酒窖中的大型陶坛与窖藏空间",
    intro:
      "天槠酒是龙羊酒业承袭杭州本地五代酿酒传承，以野生苦槠果入酒做出的江南野酿。它不是普通果酒，也不是只讲包装的地方特产，而是一杯有山林来处、有酒厂现场、有餐桌去处的酒。",
    sections: [
      {
        title: "它和普通果酒有什么不同",
        body: "天槠酒的灵魂原料是野生苦槠果。它要经过浸泡去壳、晒干研磨、蒸熟拌曲、固态发酵、蒸馏窖藏等二十多道工序，保留的是山野果实的微苦回甘，而不是甜口饮料式的讨巧路线。",
      },
      {
        title: "为什么叫江南野酿",
        body: "这杯酒的来路，是河姆渡以来的苦槠记忆，也是富阳龙羊五代酿酒人的慢手艺。发酵、陶坛、窖藏和本地餐桌一起构成了它的气质，所以它更适合被理解成一杯有文化根、有现场感的江南野酿。",
      },
    ],
  },
  "yangmei-wine-guide": {
    title: "杨梅酒怎么选，怎么泡才更放心？",
    category: "杨梅青梅",
    hero: "/images/yangmei/yangmei-picking-01.jpg",
    inline: "/images/yangmei/qingmei-picking-01.jpg",
    cta: "/images/restaurant/boss-delivery-01.jpg",
    alt: "枝头成熟杨梅与季节采摘现场",
    intro:
      "杨梅和青梅是最容易带来季节关注的内容，但客户真正关心的不是摆拍，而是果实新不新鲜、泡酒现不现场、喝起来放不放心。把这些问题说清楚，比单讲口感更有用。",
    sections: [
      {
        title: "先看果，再看泡酒现场",
        body: "杨梅酒和青梅酒最怕只剩包装好看。真正让人放心的，是果实本身的新鲜度、成熟度和来源，是不是在季节里采、在现场里泡、在真实酒厂和餐桌里被喝过。这些细节，比单纯强调甜不甜更重要。",
      },
      {
        title: "适合到厂沟通，也适合餐桌试饮",
        body: "季节泡酒最适合承接客户到厂参观、饭店试饮和小范围活动。先看到真实果实和泡酒场景，再谈企业定制、酒店联名和用酒安排，沟通会更顺，也更容易建立信任。",
      },
    ],
  },
} as const;

type ArticleSlug = keyof typeof articleMap;

export function generateStaticParams() {
  return Object.keys(articleMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articleMap[slug as ArticleSlug];
  if (!article) {
    return {};
  }

  return {
    title: `${article.title}｜龙羊酒业天槠酒`,
    description: article.intro,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articleMap[slug as ArticleSlug];

  if (!article) {
    notFound();
  }

  return (
    <main className="article-page">
      <a className="article-back" href="/">
        返回首页
      </a>
      <article className="article-shell">
        <p className="eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="article-lead">{article.intro}</p>
        <figure className="article-hero-image">
          <Image src={article.hero} alt={article.alt} fill sizes="100vw" priority />
        </figure>

        {article.sections.map((section, index) => (
          <section className="article-body-section" key={section.title}>
            <div>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </div>
            {index === 0 ? (
              <figure className="article-inline-image">
                <Image src={article.inline} alt={`${section.title}相关现场照片`} fill sizes="(max-width: 820px) 100vw, 42vw" loading="eager" />
              </figure>
            ) : null}
          </section>
        ))}

        <section className="article-cta">
          <figure>
            <Image src={article.cta} alt="龙羊酒业产品咨询与合作沟通相关现场图" fill sizes="(max-width: 820px) 100vw, 40vw" loading="eager" />
          </figure>
          <div>
            <p className="eyebrow">企业微信名片卡</p>
            <h2>想看看酒厂、酿造、了解四季浸泡酒和深度合作？</h2>
            <p>欢迎添加企业微信，聊产品、企业定制、酒店联名、到厂参观和四季浸泡酒安排。</p>
            <div className="hero-actions">
              <a className="btn primary" href="/#wechat">
                添加企业微信
              </a>
              <a className="btn secondary" href="/#wechat">
                预约到厂参观
              </a>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
