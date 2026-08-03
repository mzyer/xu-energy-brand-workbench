"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  ["overview", "00", "总览"],
  ["foundation", "01", "LOGO系统"],
  ["visual", "02", "色彩与字体"],
  ["screen", "03", "画面与字幕"],
  ["motion", "04", "概念动效"],
  ["profile", "05", "徐老师介绍"],
  ["content", "06", "栏目与封面"],
  ["intro", "07", "片头片尾"],
  ["rules", "08", "制作规范"],
  ["framework", "09", "内容框架"],
  ["templates", "10", "视频模板库"],
] as const;

const videoTemplates = [
  { id: "chapter", group: "基础组件", name: "章节标题卡", badge: "每期必用", desc: "用于章节切换，建立长视频结构感。", kicker: "CHAPTER 02 · PHYSICAL", title: "体力：一切精力的基础", subtitle: "身体如何产生、储备与恢复能量" },
  { id: "progress", group: "基础组件", name: "视频进度条", badge: "每期必用", desc: "让观众随时知道当前章节和剩余结构。", kicker: "EP. 08 · HUMAN ENERGY", title: "精力管理的四个维度", subtitle: "体力  ·  情绪  ·  脑力  ·  精神" },
  { id: "concept", group: "知识解释", name: "概念定义卡", badge: "Concept Card", desc: "用于定义、机制和重要判断，单卡停留3—5秒。", kicker: "CONCEPT · 概念定义", title: "精力不是意志力", subtitle: "它是驱动生命活动并对外做功的广义能量" },
  { id: "quote", group: "人物观点", name: "徐老师观点卡", badge: "人物记忆点", desc: "沉淀可脱离上下文独立传播的徐老师原话。", kicker: "RICK XU · 徐老师", title: "把精力留给能改变的事", subtitle: "Focus your energy on what you can change." },
  { id: "evidence", group: "证据表达", name: "研究证据卡", badge: "Evidence", desc: "把样本、年份、相关关系和证据边界放在同一画面。", kicker: "ENERGY ASSESSMENT · N=3655", title: "高分人群往往更健康、更专注", subtitle: "相关关系不等于对每个个体的因果承诺" },
  { id: "takeaway", group: "片尾总结", name: "行动总结卡", badge: "Takeaway", desc: "章节或片尾收束3条以内的行动建议。", kicker: "TAKEAWAY · 今日行动", title: "先判断，再投入精力", subtitle: "能改变：行动｜可影响：选择投入｜不可控：接受边界" },
] as const;

const dimensions = [
  { key: "P", cn: "体力", en: "Physical", role: "供应", color: "#3E9B73", note: "身体产生、储备和恢复能量" },
  { key: "E", cn: "情绪", en: "Emotional", role: "质量", color: "#E98B43", note: "情绪改变精力做功的质量" },
  { key: "M", cn: "脑力", en: "Mental", role: "能效", color: "#3F7FC4", note: "注意力决定能量如何分配" },
  { key: "S", cn: "精神", en: "Purpose", role: "方向", color: "#76589C", note: "使命与意义决定投入方向" },
];

// EDIT FLOW COPY：只修改引号内文字，不要改字段名。
const anxietyFlowCopy = {
  title: "烦恼与行动的判断路径",
  firstQuestion: "你的生活中有烦恼吗？",
  yes: "有",
  no: "没有",
  secondQuestion: "你能解决这些烦恼吗？",
  can: "能",
  cannot: "不能",
  conclusion: "那你……还担心什么？",
};

// EDIT COVER COPY：三类封面文字集中在这里修改。
const coverCopy = {
  portrait: { type: "人物观点型 · RICK XU", line1: "把精力留给", line2: "能改变的事" },
  concept: { type: "概念隐喻型 · ENERGY", line1: "精力", line2: "不是意志力", english: "ENERGY ≠ WILLPOWER" },
  mechanism: { type: "体力 · 恢复", line1: "休息了", line2: "为什么还没恢复？", english: "RECOVERY" },
};

const career = [
  ["Cargill Foods", "中国区高级经理"],
  ["Louis Dreyfus", "中国区董事经理"],
  ["Accor Services", "大中国区 CEO"],
  ["Intl. SOS", "大中国区 BU 总经理"],
  ["EntMaster", "董事长、CEO"],
  ["MedPharm", "CEO"],
] as const;

const contentChapters = [
  ["01", "精力是什么？", "第1—3期", "概念定义、测量方法、精力与时间管理"],
  ["02", "体力与人体供能", "第4—10期", "代谢、血糖、肌肉、运动、肥胖、睡眠、呼吸与饮水"],
  ["03", "情绪与认知", "第11—15期", "情绪机制、认知ABC、消极偏见、认知弹性与不确定性"],
  ["04", "注意力与大脑能效", "第16—20期", "注意力、多任务、学习、心流、走神与创造力"],
  ["05", "动机、使命与意义感", "第21—24期", "动机、自我决定论、意义感与使命建构"],
  ["06", "压力、恢复与韧性", "第25—28期", "急慢性压力、间歇、恢复方法与韧性成长"],
  ["07", "改变为什么这么难？", "第29—30期", "认知与意愿的边界、环境设计与新习惯"],
] as const;

const chapterEpisodes = [
  [
    "第1期｜我们说的‘精力’，到底是什么？",
    "第2期｜精力可以被测量吗？",
    "第3期｜为什么时间管理不能代替精力管理？",
  ],
  [
    "第4期｜人体的能量从哪里来？",
    "第5期｜为什么血糖会影响精神状态？",
    "第6期｜肌肉为什么也是代谢器官？",
    "第7期｜运动为什么能让大脑状态更好？",
    "第8期｜肥胖只是‘吃得多、动得少’吗？",
    "第9期｜我们为什么必须睡觉？",
    "第10期｜呼吸和饮水会影响疲劳吗？",
  ],
  [
    "第11期｜情绪是怎样产生的？",
    "第12期｜认知ABC模型如何解释情绪？",
    "第13期｜为什么大脑更容易注意坏消息？",
    "第14期｜人的认知可以变得更有弹性吗？",
    "第15期｜人为什么害怕不确定性？",
  ],
  [
    "第16期｜注意力为什么是有限资源？",
    "第17期｜大脑真的能‘一心多用’吗？",
    "第18期｜反复练习怎样改变大脑？",
    "第19期｜心流是一种什么状态？",
    "第20期｜发呆为什么可能与创造力有关？",
  ],
  [
    "第21期｜我们为什么愿意为某些事全力以赴？",
    "第22期｜自我决定论如何解释内驱力？",
    "第23期｜意义感会影响健康和职业发展吗？",
    "第24期｜人生使命是发现的，还是建构的？",
  ],
  [
    "第25期｜压力一定有害吗？",
    "第26期｜急性压力与慢性压力有什么不同？",
    "第27期｜为什么恢复需要‘间歇’？",
    "第28期｜冥想、呼吸和午休怎样帮助恢复？",
  ],
  [
    "第29期｜为什么仅有认知和意愿还不够？",
    "第30期｜怎样用科学方法建立新习惯？",
  ],
] as const;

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
  const [motionMode, setMotionMode] = useState<"dimensions" | "principles" | "anxiety" | "data">("dimensions");
  const [introKey, setIntroKey] = useState(0);
  const [profileKey, setProfileKey] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [templateQuery, setTemplateQuery] = useState("");
  const [activeTemplate, setActiveTemplate] = useState(0);
  const [templateTitle, setTemplateTitle] = useState(videoTemplates[0].title);
  const [templateSubtitle, setTemplateSubtitle] = useState(videoTemplates[0].subtitle);
  const [templateAccent, setTemplateAccent] = useState("#EF6A3A");
  const [templateRatio, setTemplateRatio] = useState<"wide" | "vertical">("wide");
  const introAudio = useRef<HTMLAudioElement>(null);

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
  const replayMotion = (mode = motionMode) => { setMotionMode(mode); setMotionKey((key) => key + 1); };
  const playIntro = () => {
    setIntroKey((key) => key + 1);
    if (introAudio.current) {
      introAudio.current.currentTime = 0;
      void introAudio.current.play();
    }
  };
  const chooseTemplate = (index: number) => {
    setActiveTemplate(index);
    setTemplateTitle(videoTemplates[index].title);
    setTemplateSubtitle(videoTemplates[index].subtitle);
  };

  return (
    <main>
      <aside className="rail">
        <button className="rail-brand" onClick={() => jump("overview")} aria-label="返回总览">
          <BrandMark compact />
        </button>
        <div className="rail-title"><b>品牌手册</b><span>VISUAL SYSTEM 01</span></div>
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
            <p className="hero-thesis">把精力只投入到那些你能改变的事务上</p>
            <div className="hero-chips"><span>职场问题</span><span>科学机制</span><span>真实案例</span><span>行动建议</span></div>
          </div>
          <div className="hero-orbit" aria-label="四维精力颜色图例">
            <i><span>情绪 · Emotional</span></i>
            <i><span>脑力 · Mental</span></i>
            <i><span>精神 · Purpose</span></i>
            <i><span>体力 · Physical</span></i>
          </div>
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
            <article><span>核心定位</span><h3><em>赋</em>能员工，<em>提</em>升潜力，<em>卓</em>越绩效</h3><p>帮助员工解决实际职场中遇到的精力问题，同时将精力管理相关内容进行系统性的梳理。</p></article>
            <article><span>主要受众</span><h3>职场人 · 管理者 · 组织</h3><p>同时提供个人方法与管理环境的改善视角。</p></article>
            <article><span>内容公式</span><h3>问题＋判断＋机制＋案例＋行动</h3><p>每条视频只解决一个真实而具体的问题。</p></article>
          </div>
          <div className="brand-logic">
            <article><span>01</span><b>为什么是三角形</b><p>继承徐老师PPT中的精力金字塔。稳定的底部代表身体供能，向上的轮廓代表成长、方向与卓越表现。</p></article>
            <article><span>02</span><b>为什么是四层</b><p>绿色体力、橙色情绪、蓝色脑力、紫色精神，对应供应、质量、能效和方向四种功能。</p></article>
            <article><span>03</span><b>为什么向内聚合</b><p>嵌套结构不是能量减少，而是表达分散的能量经过管理，被聚焦到真正重要的目标。</p></article>
            <article><span>04</span><b>为什么有白色光点</b><p>白点是注意力焦点，也是使命、目标和有效做功的终点；小尺寸版本会减少光晕以保持清晰。</p></article>
          </div>
          <div className="logo-family">
            <article className="logo-use logo-corner"><span>视频角标 / CORNER MARK</span><div className="corner-canvas"><BrandMark compact /><small>仅使用图形标</small></div><p><b>用途：</b>长期固定在视频左上角，建立频道识别。使用透明背景，横屏宽度约占3%—4%，与画面边缘保持至少48px安全距离，透明度建议85%—92%。</p></article>
            <article className="logo-use logo-avatar"><span>账号头像 / AVATAR</span><div className="avatar-canvas"><BrandMark compact /><b>精力管理徐老师</b><small>HUMAN ENERGY MANAGEMENT</small></div><p><b>用途：</b>用于视频号、公众号、抖音、小红书等账号头像。中文名称保持一行，英文写全；缩小到40px时仍优先保证图形和中文可辨识。</p></article>
            <article className="logo-use logo-horizontal"><span>横版组合 / PRIMARY LOCKUP</span><div className="horizontal-canvas"><img src="/assets/xu-horizontal-lockup.png" alt="精力管理徐老师横版组合标志" /></div><p><b>用途：</b>品牌的完整签名版本，用于片头片尾、主页头图、封面署名、课程文件与合作提案；保持原始长宽比，三角形不得压缩或拉伸。</p></article>
            <article className="logo-use logo-assets"><span>独立图形标 / MARK ASSETS</span><div className="mark-assets"><div className="mark-preview mark-color"><BrandMark compact /><small>彩色图形标 / COLOR</small></div><div className="mark-preview mark-mono"><BrandMark compact /><small>单色图形标 / MONO</small></div></div><p><b>用途：</b>彩色版用于视频角标、动态Logo和数字界面；单色版用于黑白打印、压印、复杂背景及极小尺寸。两版均只保留三角形与顶部焦点。</p></article>
          </div>
        </section>

        <section id="visual" className="panel warm-panel">
          <SectionHead no="02" kicker="VISUAL LANGUAGE" title="品牌色彩与字体系统" copy="主色建立专业与温度；四维颜色只承担信息分类，是本工作台基于PPT模型建立的视觉编码，并非徐老师既有官方配色。" />
          <div className="palette-grid palette-brand">
            <article className="swatch swatch-large navy"><span>PRIMARY</span><b>深海军蓝</b><code>#102A43</code></article>
            <article className="swatch swatch-large ivory"><span>CANVAS</span><b>暖象牙白</b><code>#F4F0E7</code></article>
            <article className="swatch orange"><span>FOCUS</span><b>聚焦橙</b><code>#EF6A3A</code></article>
            <article className="swatch mist"><span>SUPPORT</span><b>雾灰蓝</b><code>#D8E4E8</code></article>
          </div>
          <div className="dimension-palette" aria-label="四维精力功能色">
            {dimensions.map((item) => <article className="dimension-color" style={{ "--swatch": item.color } as React.CSSProperties} key={item.key}><span>{item.en.toUpperCase()}</span><b>{item.cn} · {item.role}</b><p>{item.note}</p><code>{item.color}</code></article>)}
          </div>
          <div className="type-specimen">
            <div className="type-main">
              <span>字体层级与关键词强调示例 / TYPE HIERARCHY</span>
              <h3>你缺的可能不是时间，<em>而是精力。</em></h3>
              <p>当我们谈“精力”的时候，谈的是驱动生命活动并对外做功的广义能量。</p>
            </div>
            <div className="type-scale">
              <p className="type-explain">展示封面、章节页和Concept Card的字号层级，不是视频正文模板；橙色只强调一个核心词。</p>
              <div><span>H1 · 52/1.08</span><b>真实问题</b></div>
              <div><span>H2 · 30/1.2</span><b>科学机制</b></div>
              <div><span>BODY · 16/1.8</span><b>PingFang SC / 思源黑体</b></div>
              <div><span>DATA · 14/1</span><b>Inter / Tabular nums</b></div>
            </div>
          </div>
          <div className="color-reasons">
            <article><i style={{ background: "#102A43" }} /><div><b>深海军蓝 · 可信</b><p>延续课程的专业底色，比纯黑更温和；适合专家出镜、研究数据和章节页面。</p></div></article>
            <article><i style={{ background: "#F4F0E7" }} /><div><b>暖象牙白 · 人文</b><p>减少企业培训和医疗网站感，接近纸张与书籍，也更适合真人肤色。</p></div></article>
            <article><i style={{ background: "#EF6A3A" }} /><div><b>聚焦橙 · 行动</b><p>与深蓝形成稳定互补，用于关键词、箭头和行动建议，不大面积滥用。</p></div></article>
            <article><i style={{ background: "#D8E4E8" }} /><div><b>雾灰蓝 · 缓冲</b><p>连接深浅画面，承担图表底色、字幕卡、辅助信息与结构分隔。</p></div></article>
            <article><i className="four-code"><em /><em /><em /><em /></i><div><b>四维编码 · 识别</b><p>绿、橙、蓝、紫只负责体力、情绪、脑力、精神的分类，不等于四个主品牌色。</p></div></article>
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
          <div className="packaging-rules">
            <article><code>01 · 字体与版权</code><b>只用可商用或开源字体</b><p>中文建议思源黑体 / Noto Sans SC，英文建议 Inter；避免把系统字体当作跨平台交付字体。正式导出前统一嵌入或转曲。</p></article>
            <article><code>02 · 字号规则</code><b>中文为主，英文辅助</b><p>1080P横屏：中文字幕52—64px，英文26—32px；概念卡主标题64—86px。中文最多两行，英文控制在中文字号的45%—55%。</p></article>
            <article><code>03 · 人物安全区</code><b>包装不遮挡面部与手势</b><p>先识别人脸和主要动作区域；角标固定左上，栏目标签右上。人物前景复杂时，Concept Card移到空侧，不从人物身体中央穿过。</p></article>
            <article><code>04 · 字幕安全区</code><b>字幕与平台UI保持距离</b><p>横屏字幕底边距画面6%—9%，竖屏底边距12%—18%；避开人物嘴部、桌面信息和平台按钮。重点词每屏最多强调1—2处。</p></article>
          </div>
        </section>

        <section id="motion" className="panel">
          <SectionHead no="04" kicker="MOTION LAB" title="概念与数据动画实验室" copy="用同一套深蓝网格、四维色和聚焦橙，把原则、模型、判断路径与数据转化为可复用的解释动画。" />
          <div className="motion-tabs" role="tablist" aria-label="动画案例">
            <button className={motionMode === "dimensions" ? "active" : ""} onClick={() => replayMotion("dimensions")}>四维模型</button>
            <button className={motionMode === "principles" ? "active" : ""} onClick={() => replayMotion("principles")}>两大原则</button>
            <button className={motionMode === "anxiety" ? "active" : ""} onClick={() => replayMotion("anxiety")}>焦虑判断</button>
            <button className={motionMode === "data" ? "active" : ""} onClick={() => replayMotion("data")}>精力数据</button>
            <button className="motion-replay" onClick={() => replayMotion()}>重新播放 ↻</button>
          </div>
          <div className="motion-lab-stage" key={`${motionMode}-${motionKey}`}>
            {motionMode === "dimensions" && <div className="dimension-scene">
              <div className="lab-heading"><span>HUMAN ENERGY SYSTEM</span><b>精力系统的四个维度</b></div>
              <div className="aligned-pyramid">
                {dimensions.map((item, index) => <div className={`aligned-layer aligned-${item.key.toLowerCase()}`} style={{ "--layer-color": item.color, "--delay": `${index * .38}s` } as React.CSSProperties} key={item.key}><span>{item.key}</span><b>{item.cn}</b><small>{item.role} · {item.en}</small></div>)}
              </div>
              <div className="scene-conclusion"><i />从供应，到方向</div>
            </div>}
            {motionMode === "principles" && <div className="principles-scene">
              <div className="principles-grid" aria-hidden="true" />
              <div className="principles-brand"><BrandMark compact /></div>
              <div className="principles-heading"><span>HUMAN ENERGY MANAGEMENT</span><b>精力管理的两大原则</b></div>
              <div className="principles-list">
                <article><strong>1</strong><div><small>精力管理的第一原则</small><p>只把精力投入到那些<br/><em>你能改变的事务上</em></p></div></article>
                <article><strong>2</strong><div><small>精力管理的第二原则</small><p>把精力投入到那些你能施加影响<br/>而可能产生<em>重大改变</em>的事务上</p></div></article>
              </div>
            </div>}
            {motionMode === "anxiety" && <div className="anxiety-scene">
              <div className="lab-heading"><span>COGNITIVE PATH</span><b>{anxietyFlowCopy.title}</b></div>
              <div className="decision-map full-flow">
                <div className="flow-node start">{anxietyFlowCopy.firstQuestion}</div>
                <div className="flow-node answer yes-one">{anxietyFlowCopy.yes}</div>
                <div className="flow-node answer no-one">{anxietyFlowCopy.no}</div>
                <div className="flow-node solve">{anxietyFlowCopy.secondQuestion}</div>
                <div className="flow-node answer no-two">{anxietyFlowCopy.cannot}</div>
                <div className="flow-node answer yes-two">{anxietyFlowCopy.can}</div>
                <div className="flow-node end">{anxietyFlowCopy.conclusion}</div>
                <i className="flow-line f1"/><i className="flow-line f2"/><i className="flow-line f3"/><i className="flow-line f4"/><i className="flow-line f5"/><i className="flow-line f6"/><i className="flow-line f7"/><i className="flow-line f8"/>
              </div>
              <div className="anxiety-notes"><p><b>确定性</b>＝死亡</p><p><b>不确定性</b>＝可能性、创造与多姿多彩；焦虑常与它相伴。</p></div>
            </div>}
            {motionMode === "data" && <div className="data-scene">
              <div className="lab-heading"><span>ENERGY ASSESSMENT · N=3655</span><b>精力测评总分分布</b></div>
              <div className="chart-wrap">
                <div className="chart-insight"><span>大数据洞见</span><b>高分人群往往更健康、更专注，也更有意义感。</b><p>相关关系不等于对每个个体的因果承诺。</p></div>
                <div className="bar-chart">{[.2,2,8.9,18.7,23.7,21.6,14.2,7.3,2.6,.8].map((value,index)=><div className="bar-slot" key={index}><span>{value}%</span><i style={{ "--bar": `${value/25*100}%`, "--delay": `${index*.09}s` } as React.CSSProperties}/><small>{index+1}</small></div>)}</div>
              </div>
              <div className="data-source">数据来源：徐老师课程PPT所示，2020年7月至2024年12月可得数据；正式发布前复核口径。</div>
              <div className="alpha-delivery"><b>可直接进入剪辑流</b><span>交付透明背景 Alpha WebM ＋ ProRes 4444 MOV；柱形、数字、标题和结论可分别开关，直接叠加在实拍画面上。</span></div>
            </div>}
          </div>
        </section>

        <section id="profile" className="panel profile-panel">
          <SectionHead no="05" kicker="EXPERT PROFILE" title="徐老师人物介绍动效" copy="依据原始履历页补全六段管理经历，改造成可插入视频、可重播的约7秒人物介绍动画。" />
          <div className="profile-toolbar"><span>16:9 · 约7秒 · 姓名 → 经历 → 定位 → 证据标签</span><button onClick={() => setProfileKey((key) => key + 1)}>重新播放 ↻</button></div>
          <div className="profile-card profile-motion" key={profileKey}>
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
              <p className="profile-history">管理经历包括 Cargill Foods、Louis Dreyfus、Accor Services、Intl. SOS、EntMaster 与 MedPharm；曾任中国区高级经理、董事经理、大中国区CEO、BU总经理、董事长及CEO等岗位。</p>
            </div>
          </div>
        </section>

        <section id="content" className="panel section-dark content-panel">
          <SectionHead no="06" kicker="EDITORIAL SYSTEM" title="标题与封面系统" copy="参考 Big Think 的杂志化知识封面逻辑：一个视觉主角、一句短标题、一个固定品牌角标；不把视频标题完整搬到封面上。" />
          <div className="bigthink-cover-grid">
            <article className="bt-cover bt-portrait">
              <img src="/assets/xu-video-frame.png" alt="人物观点型封面示例" />
              <div className="bt-shade"/><div className="bt-brand"><BrandMark compact/><span>精力管理徐老师</span></div>
              <span className="bt-type">{coverCopy.portrait.type}</span>
              <h3>{coverCopy.portrait.line1}<br/><em>{coverCopy.portrait.line2}</em></h3>
            </article>
            <article className="bt-cover bt-concept">
              <div className="concept-rings" aria-hidden="true"><i/><i/><i/><i/></div>
              <div className="bt-brand"><BrandMark compact/><span>精力管理徐老师</span></div>
              <span className="bt-type">{coverCopy.concept.type}</span>
              <h3>{coverCopy.concept.line1}<br/><em>{coverCopy.concept.line2}</em></h3>
              <small>{coverCopy.concept.english}</small>
            </article>
            <article className="bt-cover bt-mechanism">
              <img src="/assets/xu-video-frame.png" alt="机制问题型封面示例" />
              <div className="mechanism-panel"><BrandMark compact/><span>{coverCopy.mechanism.type}</span></div>
              <h3>{coverCopy.mechanism.line1}<br/><em>{coverCopy.mechanism.line2}</em></h3>
              <b>{coverCopy.mechanism.english}</b>
            </article>
          </div>
          <div className="cover-archetypes">
            <article><span>01</span><b>人物观点型</b><p>徐老师或嘉宾占画面40%—60%，封面只放一句可独立传播的判断。</p></article>
            <article><span>02</span><b>概念隐喻型</b><p>用四维色、环形、聚焦点或数据结构解释抽象概念，减少人物依赖。</p></article>
            <article><span>03</span><b>机制问题型</b><p>人物与概念图并置，用“现象＋为什么”制造认知缺口，但不夸大结论。</p></article>
          </div>
          <div className="title-lab">
            <div><span>封面短标题</span><b>把精力留给能改变的事</b><small>6—12字 · 一眼能读完 · 不超过两行</small></div>
            <div><span>视频正式标题</span><b>为什么无法改变的事最消耗精力？从控制感到职场焦虑</b><small>标题补足问题、机制和搜索关键词</small></div>
            <div><span>系列标签</span><p><i>#脑力能效</i><i>#职场精力</i><i>#注意力</i><i>#管理者必看</i></p><small>1个系列标签＋2个主题标签＋1个人群标签</small></div>
          </div>
        </section>

        <section id="intro" className="panel intro-panel section-dark">
          <SectionHead no="07" kicker="OPENING & CLOSING" title="带音效的片头示例" copy="推荐先用真实问题冷开场，再让品牌动画闪现1.5秒；点击下方按钮可同时重播画面与原创聚焦音效。" />
          <div className="intro-layout">
            <div className="intro-demo" key={introKey}>
              <div className="intro-grid" />
              <div className="intro-energy"><i /><i /><i /><i /></div>
              <div className="intro-lock"><BrandMark /><p>ENERGY IN FOCUS</p></div>
              <div className="intro-flash" />
            </div>
            <div className="intro-guide">
              <div className="cold-open"><span>0—4 SEC · 冷开场</span><b>“为什么开了一天会，明明没做体力活，却这么累？”</b></div>
              <div className="bumper"><span>4—5.5 SEC · 品牌闪现</span><b>四维能量聚合 → LOGO形成 → 白色焦点亮起</b></div>
              <button onClick={playIntro}>播放带音效片头 <i>▶</i></button>
              <audio ref={introAudio} src="/assets/energy-focus-intro.wav" preload="auto" />
              <small>声音结构：上升气流＋双音聚焦＋高频光点。无旁白，可直接叠加在真实口播后。</small>
            </div>
          </div>
          <div className="outro-plan">
            <article><span>片尾 01</span><b>一句话总结</b><p>管理精力，不是永远保持高能量，而是在需要时调用它。</p></article>
            <article><span>片尾 02</span><b>下一期预告</b><p>下一期：为什么多任务反而让你的效率更低？</p></article>
            <article><span>片尾 03</span><b>品牌收束</b><p>四层能量回到LOGO，只留下三角形和白色聚焦点。</p></article>
          </div>
        </section>

        <section id="rules" className="panel rules-panel">
          <SectionHead no="08" kicker="PRODUCTION RULES" title="把品牌系统真正用进每一期视频" copy="一套视觉只有在重复使用中才会成为品牌。以下规则同时约束脚本、画面和证据表达。" />
          <div className="rules-grid">
            <article><span>01</span><b>一条视频，只解决一个问题</b><p>现象 → 判断 → 机制 → 案例 → 员工/管理者解法 → 一句话总结。</p></article>
            <article><span>02</span><b>视觉必须承担解释任务</b><p>抽象概念进入Concept Card；真实判断回到徐老师；数据进入证据卡。</p></article>
            <article><span>03</span><b>明确证据边界</b><p>使用“研究发现、可能机制、仍有争议、个体差异、需要专业评估”等标签。</p></article>
            <article><span>04</span><b>中英文有主次</b><p>中文是主要传播语言；英文用于术语、章节和核心结论的辅助翻译。</p></article>
          </div>
        </section>
        <section id="framework" className="panel framework-panel section-dark">
          <SectionHead no="09" kicker="CONTENT ARCHITECTURE" title="精力管理科普视频内容框架" copy="依据《精力管理科普视频提纲-正式版rev》整理：先用统一结构保证每期可信、易懂、可执行，再以七个章节铺开30期内容。" />
          <div className="episode-formula">
            <span>每期标准结构</span>
            <ol><li>现象或问题</li><li>概念定义</li><li>作用机制</li><li>研究证据</li><li>常见误区</li><li>实际应用</li><li>一句话总结</li></ol>
          </div>
          <div className="framework-summary">
            <div><b>30</b><span>正式选题</span></div><div><b>7</b><span>内容章节</span></div><div><b>4D</b><span>体力 · 情绪 · 脑力 · 精神</span></div><div><b>1</b><span>每期只回答一个主要问题</span></div>
          </div>
          <div className="chapter-grid">
            {contentChapters.map(([no,title,range,topics], index) => <button type="button" className={activeChapter === index ? "active" : ""} aria-pressed={activeChapter === index} onClick={() => setActiveChapter(index)} style={{ "--chapter-color": dimensions[index % 4].color, "--chapter-delay": `${index * .08}s` } as React.CSSProperties} key={no}><span>{no}</span><div><small>{range}</small><h3>{title}</h3><p>{topics}</p><i>查看具体内容 →</i></div></button>)}
          </div>
          <div className="chapter-detail" key={activeChapter}>
            <header><span>CHAPTER {contentChapters[activeChapter][0]}</span><h3>{contentChapters[activeChapter][1]}</h3><p>{contentChapters[activeChapter][3]}</p></header>
            <div className="episode-list">
              {chapterEpisodes[activeChapter].map((episode, index) => <article style={{ "--episode-delay": `${index * .06}s` } as React.CSSProperties} key={episode}><span>{String(index + 1).padStart(2,"0")}</span><b>{episode}</b></article>)}
            </div>
          </div>
          <div className="framework-boundary"><b>发布边界</b><span>区分已知事实、研究发现与可能机制</span><span>相关不等于因果</span><span>提供低风险行动建议</span><span>健康问题提示专业评估</span></div>
        </section>
        <section id="templates" className="panel template-library-panel">
          <SectionHead no="10" kicker="VIDEO TEMPLATE LIBRARY" title="徐老师视频模板库" copy="参考 YUAN 轻量模板库的选择与编辑逻辑，转化为徐老师频道专属组件。选择模板后可直接修改文字、强调色和横竖比例，右侧同步预览。" />
          <div className="template-library-tools">
            <div><b>频道固定模板</b><span>6种基础组件 · 保持同一品牌调性</span></div>
            <label><span>搜索模板</span><input value={templateQuery} onChange={(event) => setTemplateQuery(event.target.value)} placeholder="章节 / 观点 / 数据 / 总结" /></label>
          </div>
          <div className="template-library-grid">
            {videoTemplates.map((template, index) => {
              const matched = `${template.group}${template.name}${template.desc}`.toLowerCase().includes(templateQuery.toLowerCase());
              if (!matched) return null;
              return <button type="button" className={`template-choice ${activeTemplate === index ? "active" : ""}`} onClick={() => chooseTemplate(index)} key={template.id}>
                <div className={`template-thumb thumb-${template.id}`}><span>{template.kicker}</span><b>{template.title}</b><i style={{ background: templateAccent }} /></div>
                <div className="template-choice-copy"><span>{template.group}</span><h3>{template.name}</h3><p>{template.desc}</p><small>{template.badge}</small></div>
              </button>;
            })}
          </div>
          <div className="template-editor" id="template-editor">
            <div className="template-form">
              <span className="card-label">LIVE EDITOR · 文字可直接修改</span>
              <h3>{videoTemplates[activeTemplate].name}</h3>
              <label><span>主标题</span><textarea value={templateTitle} onChange={(event) => setTemplateTitle(event.target.value)} rows={2} /></label>
              <label><span>辅助说明 / 英文</span><textarea value={templateSubtitle} onChange={(event) => setTemplateSubtitle(event.target.value)} rows={3} /></label>
              <div className="template-setting"><span>画面比例</span><button className={templateRatio === "wide" ? "active" : ""} onClick={() => setTemplateRatio("wide")}>16:9 横屏</button><button className={templateRatio === "vertical" ? "active" : ""} onClick={() => setTemplateRatio("vertical")}>9:16 竖屏</button></div>
              <div className="template-setting"><span>强调颜色</span>{["#EF6A3A", "#3E9B73", "#3F7FC4", "#76589C"].map((color) => <button className={`template-color ${templateAccent === color ? "active" : ""}`} aria-label={`选择颜色 ${color}`} style={{ background: color }} onClick={() => setTemplateAccent(color)} key={color} />)}</div>
              <div className="template-rules"><b>统一规则</b><p>中文主标题最多两行；强调色只用于一个关键词或一条结构线；横屏保留6%安全边距，竖屏保留12%底部平台安全区。</p></div>
            </div>
            <div className="template-stage-shell">
              <div className={`template-stage ${templateRatio}`} style={{ "--template-accent": templateAccent } as React.CSSProperties}>
                <div className="template-stage-grid" />
                <div className="template-stage-brand"><BrandMark compact /><span>精力管理徐老师</span></div>
                <div className="template-stage-copy"><span>{videoTemplates[activeTemplate].kicker}</span><h3>{templateTitle}</h3><p>{templateSubtitle}</p></div>
                <div className="template-stage-index"><b>{String(activeTemplate + 1).padStart(2,"0")}</b><span>HUMAN ENERGY MANAGEMENT</span></div>
              </div>
              <p>实时预览 · 编辑内容仅保存在当前浏览器会话，不会改动前面品牌手册。</p>
            </div>
          </div>
        </section>
        <footer><BrandMark compact /><span>精力管理徐老师 · BRAND WORKBENCH</span><small>V1.0 / 2026</small></footer>
      </div>
    </main>
  );
}
