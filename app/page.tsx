"use client";

import { useEffect, useState } from "react";

const navItems = [
  ["overview", "00", "总览"],
  ["foundation", "01", "基础信息"],
  ["visual", "02", "色彩与字体"],
  ["screen", "03", "画面与字幕"],
  ["motion", "04", "概念动效"],
  ["profile", "05", "徐老师介绍"],
  ["content", "06", "栏目与封面"],
  ["rules", "07", "制作规范"],
] as const;

const dimensions = [
  { key: "P", cn: "体力", en: "Physical", role: "供应", color: "#3E9B73", note: "身体产生、储备和恢复能量" },
  { key: "E", cn: "情绪", en: "Emotional", role: "质量", color: "#E98B43", note: "情绪改变精力做功的质量" },
  { key: "M", cn: "脑力", en: "Mental", role: "能效", color: "#3F7FC4", note: "注意力决定能量如何分配" },
  { key: "S", cn: "精神", en: "Purpose", role: "方向", color: "#76589C", note: "使命与意义决定投入方向" },
];

const topics = [
  ["01", "精力基础", "精力是什么、如何测量、为什么值得管理"],
  ["02", "身体供能", "饮食、血糖、运动、睡眠与恢复"],
  ["03", "情绪质量", "认知ABC、消极偏见与情绪调节"],
  ["04", "脑力能效", "注意力、多任务、心流与工作边界"],
  ["05", "精神方向", "动机、使命、意义感与工作选择"],
  ["06", "压力与成长", "压力—间歇—恢复—成长"],
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-lockup ${compact ? "compact" : ""}`} aria-label="精力管理徐老师品牌标志">
      <div className="focus-mark" aria-hidden="true">
        <span className="mark-layer layer-four" />
        <span className="mark-layer layer-three" />
        <span className="mark-layer layer-two" />
        <span className="mark-layer layer-one" />
        <i />
      </div>
      {!compact && (
        <div className="brand-wordmark">
          <strong>精力管理徐老师</strong>
          <span>HUMAN ENERGY MANAGEMENT</span>
        </div>
      )}
    </div>
  );
}

function SectionHead({ no, kicker, title, copy }: { no: string; kicker: string; title: string; copy: string }) {
  return (
    <header className="section-head">
      <div className="section-index">{no}</div>
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
        <p className="section-copy">{copy}</p>
      </div>
    </header>
  );
}

export default function Home() {
  const [active, setActive] = useState("overview");
  const [subtitleMode, setSubtitleMode] = useState<"standard" | "concept" | "quote">("standard");
  const [motionKey, setMotionKey] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.1, 0.35, 0.6] },
    );
    navItems.forEach(([id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main>
      <aside className="rail">
        <button className="rail-brand" onClick={() => jump("overview")} aria-label="返回总览">
          <BrandMark compact />
        </button>
        <div className="rail-title"><b>品牌工作台</b><span>VISUAL SYSTEM 01</span></div>
        <nav aria-label="工作台目录">
          {navItems.map(([id, no, label]) => (
            <button key={id} className={active === id ? "active" : ""} onClick={() => jump(id)}>
              <span>{no}</span>{label}
            </button>
          ))}
        </nav>
        <div className="rail-footer"><span>STATUS</span><b><i /> 初版提案</b><small>基于徐老师现有课程与视频资料</small></div>
      </aside>

      <div className="workspace">
        <section id="overview" className="hero section-dark">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-top"><span>BRAND WORKBENCH · 2026</span><span>01 / FOUNDATION</span></div>
          <div className="hero-content">
            <div className="hero-mark"><BrandMark /></div>
            <p className="hero-thesis">解释个人的精力问题，如何被工作方式、管理行为和组织环境共同塑造。</p>
            <div className="hero-chips"><span>职场问题</span><span>科学机制</span><span>真实案例</span><span>行动建议</span></div>
          </div>
          <div className="hero-orbit" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="hero-bottom"><b>能量聚焦</b><span>ENERGY IN FOCUS</span></div>
        </section>

        <section id="foundation" className="panel">
          <SectionHead no="01" kicker="BRAND FOUNDATION" title="基础信息与账号定位" copy="以徐老师本人建立可信度，以精力管理体系建立长期内容资产。" />
          <div className="foundation-grid">
            <article className="logo-stage">
              <span className="card-label">PRIMARY LOCKUP</span>
              <BrandMark />
              <div className="logo-note"><span>核心意象</span><b>四层能量，由分散到聚焦</b></div>
            </article>
            <article className="identity-card">
              <span className="card-label">ACCOUNT NAME</span>
              <div className="identity-row"><span>中文名称</span><strong>精力管理徐老师</strong></div>
              <div className="identity-row"><span>英文名称</span><strong>Human Energy Management</strong></div>
              <div className="identity-row"><span>品牌概念</span><strong>能量聚焦 · Energy in Focus</strong></div>
              <div className="identity-row"><span>一句话介绍</span><p>用科学解释职场精力，用经验给出可执行的判断。</p></div>
            </article>
          </div>
          <div className="positioning-row">
            <article><span>核心定位</span><h3>职场精力的科学解释者</h3><p>不做泛效率技巧，也不做企业培训录像。</p></article>
            <article><span>主要受众</span><h3>职场人 · 管理者 · 组织</h3><p>同时提供个人方法与管理环境的改善视角。</p></article>
            <article><span>内容公式</span><h3>问题＋判断＋机制＋案例＋行动</h3><p>每条视频只解决一个真实而具体的问题。</p></article>
          </div>
        </section>

        <section id="visual" className="panel warm-panel">
          <SectionHead no="02" kicker="VISUAL LANGUAGE" title="品牌色彩与字体系统" copy="主色建立专业与温度；四维颜色只承担信息分类，是本工作台基于PPT模型建立的视觉编码，并非徐老师既有官方配色。" />
          <div className="palette-grid">
            <article className="swatch swatch-large navy"><span>PRIMARY</span><b>深海军蓝</b><code>#102A43</code></article>
            <article className="swatch swatch-large ivory"><span>CANVAS</span><b>暖象牙白</b><code>#F4F0E7</code></article>
            <article className="swatch orange"><span>FOCUS</span><b>聚焦橙</b><code>#EF6A3A</code></article>
            <article className="swatch mist"><span>SUPPORT</span><b>雾灰蓝</b><code>#D8E4E8</code></article>
            {dimensions.map((item) => <article className="swatch dimension-swatch" style={{ "--swatch": item.color } as React.CSSProperties} key={item.key}><span>{item.en.toUpperCase()}</span><b>{item.cn} · {item.role}</b><code>{item.color}</code></article>)}
          </div>
          <div className="type-specimen">
            <div className="type-main">
              <span>标题 / DISPLAY</span>
              <h3>你缺的可能不是时间，<em>而是精力。</em></h3>
              <p>当我们谈“精力”的时候，谈的是驱动生命活动并对外做功的广义能量。</p>
            </div>
            <div className="type-scale">
              <div><span>H1 · 52/1.08</span><b>真实问题</b></div>
              <div><span>H2 · 30/1.2</span><b>科学机制</b></div>
              <div><span>BODY · 16/1.8</span><b>PingFang SC / 思源黑体</b></div>
              <div><span>DATA · 14/1</span><b>Inter / Tabular nums</b></div>
            </div>
          </div>
        </section>

        <section id="screen" className="panel section-dark media-panel">
          <SectionHead no="03" kicker="ON-SCREEN SYSTEM" title="真实画面、字幕与Concept Card" copy="使用指定视频的真实画面建立访谈包装示例。字幕不遮挡人物，英文只作为辅助信息。" />
          <div className="media-layout">
            <div className="video-mockup">
              <img src="/assets/xu-video-frame.png" alt="徐老师访谈视频画面" />
              <div className="video-shade" />
              <BrandMark compact />
              <div className="episode-badge"><span>情绪质量</span><b>EP. 08</b></div>
              <div className={`subtitle subtitle-${subtitleMode}`}>
                {subtitleMode === "standard" && <><strong>精力管理，不是让你一直保持高能量。</strong><span>Energy management is not about staying at full power all the time.</span></>}
                {subtitleMode === "concept" && <><small>CONCEPT · 概念定义</small><strong>真正重要的是：<em>在需要时调用精力。</em></strong><span>What matters is accessing energy when it counts.</span></>}
                {subtitleMode === "quote" && <><small>RICK XU · 徐老师</small><strong>“把精力投入到那些你能改变的事务上。”</strong><span>Focus your energy only on what you can change.</span></>}
              </div>
            </div>
            <div className="media-controls">
              <span className="card-label">CAPTION PRESETS</span>
              <button className={subtitleMode === "standard" ? "selected" : ""} onClick={() => setSubtitleMode("standard")}><b>01</b><span>常规双语字幕<small>口播信息，中文优先</small></span></button>
              <button className={subtitleMode === "concept" ? "selected" : ""} onClick={() => setSubtitleMode("concept")}><b>02</b><span>概念强调卡<small>定义、机制、关键判断</small></span></button>
              <button className={subtitleMode === "quote" ? "selected" : ""} onClick={() => setSubtitleMode("quote")}><b>03</b><span>人物观点卡<small>建立徐老师的记忆点</small></span></button>
              <div className="safe-note"><b>字幕安全区</b><p>中文最多两行；英文约为中文字号的50%；重点词只强调1—2处。</p></div>
            </div>
          </div>
        </section>

        <section id="motion" className="panel">
          <SectionHead no="04" kicker="MOTION & DATA" title="四维精力与数据动效" copy="动效负责解释概念，不负责制造热闹。点击重新播放，观察四维如何由底层供应逐步形成方向。" />
          <div className="motion-layout">
            <div className="motion-stage" key={motionKey}>
              <div className="motion-heading"><span>HUMAN ENERGY SYSTEM</span><b>精力系统的四个维度</b></div>
              <div className="energy-stack">
                {dimensions.map((item, index) => <div className="energy-layer" style={{ "--layer-color": item.color, "--delay": `${index * .42}s` } as React.CSSProperties} key={item.key}><span>{item.key}</span><b>{item.cn}</b><small>{item.role} · {item.en}</small></div>)}
              </div>
              <div className="focus-line"><i /><span>从供应，到方向</span></div>
            </div>
            <div className="data-stack">
              <article className="metric-card"><span>精力 → 绩效</span><b className="count-up">22<sup>%</sup></b><p>可解释的绩效表现差异</p><small>课程PPT所示数据表达示例</small></article>
              <article className="metric-card contrast"><span>高分组 vs 低分组</span><b>+35<sup>%</sup></b><p>平均绩效得分差异</p><small>正式发布前应复核原始研究</small></article>
              <article className="growth-card"><span>成长机制</span><div><b>压力</b><i>＋</i><b>间歇</b><i>＝</i><strong>成长</strong></div><p>恢复不是停止，而是适应发生的阶段。</p></article>
              <button className="replay" onClick={() => setMotionKey((key) => key + 1)}>重新播放动效 <span>↻</span></button>
            </div>
          </div>
        </section>

        <section id="profile" className="panel profile-panel">
          <SectionHead no="05" kicker="EXPERT PROFILE" title="徐老师人物介绍" copy="介绍不堆砌头衔，而是回答：为什么由徐老师来讲这件事。" />
          <div className="profile-card">
            <div className="profile-portrait"><img src="/assets/xu-video-frame.png" alt="徐老师在访谈现场" /><div className="portrait-mask" /><span>RICK XU</span></div>
            <div className="profile-copy">
              <span className="profile-tag">精力管理™的研习、实践和传播者</span>
              <h3>徐老师<br/><em>Rick Xu</em></h3>
              <p className="profile-lead">从20年外企高管经历出发，把组织心理、行为科学和真实管理案例，转化成职场人听得懂、用得上的精力管理方法。</p>
              <div className="profile-proof">
                <div><b>20+</b><span>年企业管理经验</span></div>
                <div><b>4D</b><span>四维精力体系</span></div>
                <div><b>Evidence</b><span>研究证据导向</span></div>
              </div>
              <p className="profile-history">曾任多家跨国及专业服务企业中国区管理岗位；长期围绕精力、健康、绩效、情绪、注意力和意义感开展研究、课程与实践。</p>
            </div>
          </div>
        </section>

        <section id="content" className="panel section-dark content-panel">
          <SectionHead no="06" kicker="EDITORIAL SYSTEM" title="账号栏目、标题与封面系统" copy="建立稳定栏目分类，让观众快速识别内容；封面负责提出问题，正式标题负责补足信息和搜索关键词。" />
          <div className="topic-grid">
            {topics.map(([no, title, desc], index) => <article key={no} style={{ "--topic-color": dimensions[index % 4].color } as React.CSSProperties}><span>{no}</span><div><b>{title}</b><p>{desc}</p></div></article>)}
          </div>
          <div className="cover-system">
            <article className="cover-card cover-wide">
              <img src="/assets/xu-video-frame.png" alt="横版视频封面示例" />
              <div className="cover-overlay" />
              <div className="cover-brand"><BrandMark compact /><span>精力管理徐老师</span></div>
              <span className="cover-category">脑力能效 · EP.12</span>
              <h3>开了一天会，<br/><em>为什么这么累？</em></h3>
              <div className="cover-concept"><i /><i /><i /><b>注意力残留</b></div>
            </article>
            <article className="cover-card cover-vertical">
              <img src="/assets/xu-video-frame.png" alt="竖版视频封面示例" />
              <div className="cover-overlay" />
              <span className="cover-category">压力与成长</span>
              <h3>休息了，<br/>为什么还没恢复？</h3>
              <div className="vertical-footer"><BrandMark compact /><span>精力管理徐老师</span></div>
            </article>
          </div>
          <div className="title-lab">
            <div><span>封面短标题</span><b>开了一天会，为什么这么累？</b><small>8—14字 · 只保留矛盾和问题</small></div>
            <div><span>视频正式标题</span><b>会议为什么让人疲惫？注意力残留、任务切换与情绪劳动</b><small>补充机制词 · 兼顾搜索与信息完整度</small></div>
            <div><span>系列标签</span><p><i>#脑力能效</i><i>#职场精力</i><i>#注意力</i><i>#管理者必看</i></p><small>1个系列标签＋2个主题标签＋1个人群标签</small></div>
          </div>
        </section>

        <section id="rules" className="panel rules-panel">
          <SectionHead no="07" kicker="PRODUCTION RULES" title="把品牌系统真正用进每一期视频" copy="一套视觉只有在重复使用中才会成为品牌。以下规则同时约束脚本、画面和证据表达。" />
          <div className="rules-grid">
            <article><span>01</span><b>一条视频，只解决一个问题</b><p>现象 → 判断 → 机制 → 案例 → 员工/管理者解法 → 一句话总结。</p></article>
            <article><span>02</span><b>视觉必须承担解释任务</b><p>抽象概念进入Concept Card；真实判断回到徐老师；数据进入证据卡。</p></article>
            <article><span>03</span><b>明确证据边界</b><p>使用“研究发现、可能机制、仍有争议、个体差异、需要专业评估”等标签。</p></article>
            <article><span>04</span><b>中英文有主次</b><p>中文是主要传播语言；英文用于术语、章节和核心结论的辅助翻译。</p></article>
          </div>
          <div className="deliverables"><b>下一阶段可展开</b><span>动态LOGO</span><span>片头/片尾</span><span>章节页</span><span>7类Concept Card</span><span>横竖字幕包</span><span>封面母版</span></div>
          <div className="expansion-roadmap">
            <article><span>01</span><div><b>动态LOGO</b><p>四层能量依次汇聚，顶部形成聚焦点；输出透明背景横竖版。</p></div><small>2—3 SEC</small></article>
            <article><span>02</span><div><b>片头 / 片尾</b><p>问题快速入场，片尾统一观点回收、账号署名与下一期引导。</p></div><small>3—5 SEC</small></article>
            <article><span>03</span><div><b>章节页</b><p>真实问题、徐老师的判断、科学机制、职场案例、行动建议。</p></div><small>6 TYPES</small></article>
            <article><span>04</span><div><b>7类 Concept Card</b><p>定义、机制、对比、误区、证据、职场案例和行动建议。</p></div><small>7 TYPES</small></article>
            <article><span>05</span><div><b>横竖字幕包</b><p>常规双语、概念强调、人物观点、数据与证据来源五类模板。</p></div><small>16:9 · 9:16</small></article>
            <article><span>06</span><div><b>封面母版</b><p>横版、竖版与方形三种比例，共用栏目、标题和人物安全区。</p></div><small>3 RATIOS</small></article>
          </div>
        </section>
        <footer><BrandMark compact /><span>精力管理徐老师 · BRAND WORKBENCH</span><small>V1.0 / 2026</small></footer>
      </div>
    </main>
  );
}
