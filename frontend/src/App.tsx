import { useEffect, useMemo, useState } from "react";

type IconProps = { className?: string };

const ArrowUpRight = ({ className = "size-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SearchIcon = ({ className = "size-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const MenuIcon = ({ className = "size-5" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const CopyIcon = ({ className = "size-4" }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="8" y="8" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const Logo = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className="group flex items-center gap-2.5" aria-label="DVLPR 홈">
    <span className="grid size-8 place-items-center rounded-[9px] bg-[#172033] text-[12px] font-bold tracking-[-0.04em] text-white transition-transform group-hover:-rotate-3">
      D/
    </span>
    <span className="text-[15px] font-extrabold tracking-[-0.03em] text-[#172033]">DVLPR.LOG</span>
  </button>
);

const posts = [
  {
    category: "Architecture",
    title: "대규모 프론트엔드의 상태 관리를 다시 설계하기",
    description: "복잡한 전역 상태를 도메인 단위로 분리하고, 예측 가능한 데이터 흐름을 만드는 과정에서 배운 것들.",
    date: "2025. 02. 18",
    read: "12분",
    number: "01",
    featured: true,
  },
  {
    category: "Frontend",
    title: "React Server Components, 실제 서비스에 적용한 기록",
    description: "경계를 나누는 기준부터 스트리밍과 캐시 전략까지, 팀이 겪은 시행착오를 정리했습니다.",
    date: "2025. 02. 12",
    read: "9분",
    number: "02",
  },
  {
    category: "Infrastructure",
    title: "배포 파이프라인을 8분에서 90초로",
    description: "병렬화, 레이어 캐시, 변경 감지를 조합해 CI의 병목을 단계적으로 줄인 방법입니다.",
    date: "2025. 02. 05",
    read: "7분",
    number: "03",
  },
  {
    category: "Data",
    title: "이벤트 기반 아키텍처의 실패를 다루는 법",
    description: "재시도만으로 해결되지 않는 분산 시스템의 실패를 관찰하고 복구하는 패턴을 살펴봅니다.",
    date: "2025. 01. 28",
    read: "11분",
    number: "04",
  },
  {
    category: "Backend",
    title: "타입 안전한 API 클라이언트 만들기",
    description: "OpenAPI 스키마를 단일 진실 공급원으로 사용해 프론트엔드와 서버의 계약을 동기화합니다.",
    date: "2025. 01. 21",
    read: "6분",
    number: "05",
  },
];

const categories = ["All", "Frontend", "Backend", "Architecture", "Infrastructure", "Data"];

function Header({ onHome, onArticle }: { onHome: () => void; onArticle: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e9ee] bg-[#fbfbfc]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <Logo onClick={onHome} />
        <nav className="hidden items-center gap-8 text-[13px] font-semibold text-[#667085] md:flex" aria-label="주요 메뉴">
          <button onClick={onHome} className="transition-colors hover:text-[#172033]">아티클</button>
          <button className="transition-colors hover:text-[#172033]">시리즈</button>
          <button onClick={onArticle} className="transition-colors hover:text-[#172033]">토픽</button>
          <button className="transition-colors hover:text-[#172033]">소개</button>
        </nav>
        <div className="flex items-center gap-2">
          <button className="grid size-9 place-items-center rounded-lg text-[#667085] transition-colors hover:bg-[#f0f1f4] hover:text-[#172033]" aria-label="검색">
            <SearchIcon />
          </button>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hidden h-9 items-center rounded-lg border border-[#dfe2e8] px-3 text-[12px] font-semibold text-[#344054] transition-colors hover:border-[#b9c0cc] sm:flex">
            GitHub
            <ArrowUpRight className="ml-1.5 size-3.5" />
          </a>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="grid size-9 place-items-center rounded-lg md:hidden" aria-label="메뉴 열기">
            <MenuIcon />
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="border-t border-[#e7e9ee] bg-white px-5 py-4 text-sm font-semibold text-[#475467] md:hidden">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-4">
            <button onClick={() => { onHome(); setMobileOpen(false); }} className="text-left">아티클</button>
            <button className="text-left">시리즈</button>
            <button onClick={() => { onArticle(); setMobileOpen(false); }} className="text-left">토픽</button>
            <button className="text-left">소개</button>
          </div>
        </nav>
      )}
    </header>
  );
}

function HomePage({ onOpen }: { onOpen: () => void }) {
  const [selected, setSelected] = useState("All");
  const filteredPosts = selected === "All" ? posts.slice(1) : posts.slice(1).filter((post) => post.category === selected);

  return (
    <>
      <main>
        <section className="border-b border-[#e7e9ee]">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 lg:grid-cols-[1.35fr_.65fr] lg:px-8 lg:py-24">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-8 bg-[#275ee7]" />
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#275ee7]">Engineering journal</span>
              </div>
              <h1 className="max-w-[770px] text-[42px] font-extrabold leading-[1.15] tracking-[-0.055em] text-[#172033] sm:text-[56px] lg:text-[64px]">
                더 나은 코드를 위한
                <br />
                깊이 있는 기록.
              </h1>
              <p className="mt-7 max-w-[610px] text-[17px] leading-8 tracking-[-0.015em] text-[#667085]">
                소프트웨어를 설계하고 운영하며 발견한 문제와 해답을 공유합니다.
                실제 경험에서 출발한 기술과 인사이트를 만나보세요.
              </p>
            </div>
            <div className="flex items-end lg:justify-end">
              <div className="w-full max-w-[330px] border-t border-[#cfd4dc] pt-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#98a2b3]">Explore by topic</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {categories.slice(1).map((category) => (
                    <button key={category} onClick={() => setSelected(category)} className="rounded-full border border-[#e1e4e9] bg-white px-3 py-1.5 text-[12px] font-medium text-[#475467] transition-colors hover:border-[#275ee7] hover:text-[#275ee7]">
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#275ee7]">Editor&apos;s pick</span>
              <h2 className="mt-2 text-[24px] font-bold tracking-[-0.035em] text-[#172033]">주목할 아티클</h2>
            </div>
            <span className="hidden font-mono text-[11px] text-[#98a2b3] sm:block">FEATURED / 01</span>
          </div>
          <button onClick={onOpen} className="group grid w-full overflow-hidden rounded-2xl border border-[#dfe3ea] bg-white text-left shadow-[0_1px_2px_rgba(16,24,40,.03)] transition-all hover:-translate-y-0.5 hover:border-[#bfc7d3] hover:shadow-[0_12px_30px_rgba(16,24,40,.06)] lg:grid-cols-[.72fr_1.28fr]">
            <div className="relative flex min-h-[310px] flex-col justify-between overflow-hidden bg-[#172033] p-7 sm:p-10">
              <div className="absolute -right-10 -top-16 size-52 rounded-full border border-white/10" />
              <div className="absolute -right-3 -top-4 size-32 rounded-full border border-white/10" />
              <div className="relative flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                <span>System design</span>
                <span>01</span>
              </div>
              <div className="relative font-mono text-[13px] leading-8 text-[#8da9ff]">
                <p><span className="text-[#7f8a9e]">01</span>&nbsp;&nbsp;state <span className="text-white/60">→</span> domain</p>
                <p><span className="text-[#7f8a9e]">02</span>&nbsp;&nbsp;event <span className="text-white/60">→</span> reducer</p>
                <p><span className="text-[#7f8a9e]">03</span>&nbsp;&nbsp;view&nbsp; <span className="text-white/60">←</span> selector</p>
              </div>
            </div>
            <div className="flex min-h-[310px] flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <div className="mb-5 flex items-center gap-3 text-[12px] font-semibold text-[#275ee7]">
                  <span>Architecture</span>
                  <span className="size-1 rounded-full bg-[#c6ccd5]" />
                  <span className="font-medium text-[#98a2b3]">12분 소요</span>
                </div>
                <h3 className="max-w-[650px] text-[29px] font-bold leading-[1.3] tracking-[-0.04em] text-[#172033] sm:text-[36px]">
                  대규모 프론트엔드의<br className="hidden sm:block" /> 상태 관리를 다시 설계하기
                </h3>
                <p className="mt-5 max-w-[610px] text-[15px] leading-7 text-[#667085]">
                  복잡한 전역 상태를 도메인 단위로 분리하고, 예측 가능한 데이터 흐름을 만드는 과정에서 배운 것들.
                </p>
              </div>
              <div className="mt-9 flex items-center justify-between border-t border-[#eceef2] pt-5 text-[12px] text-[#98a2b3]">
                <span>2025. 02. 18</span>
                <span className="flex items-center gap-2 font-semibold text-[#344054] transition-colors group-hover:text-[#275ee7]">읽어보기 <ArrowUpRight /></span>
              </div>
            </div>
          </button>
        </section>

        <section className="border-t border-[#e7e9ee] bg-white">
          <div className="mx-auto max-w-[1240px] px-5 py-16 lg:px-8 lg:py-20">
            <div className="mb-8 flex flex-col gap-6 border-b border-[#dfe2e8] pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#98a2b3]">Latest notes</span>
                <h2 className="mt-2 text-[24px] font-bold tracking-[-0.035em] text-[#172033]">최근 아티클</h2>
              </div>
              <div className="flex gap-1 overflow-x-auto">
                {categories.map((category) => (
                  <button key={category} onClick={() => setSelected(category)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-[12px] font-semibold transition-colors ${selected === category ? "bg-[#172033] text-white" : "text-[#667085] hover:bg-[#f3f4f6] hover:text-[#172033]"}`}>
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div>
              {filteredPosts.length ? filteredPosts.map((post) => (
                <button key={post.number} onClick={onOpen} className="group grid w-full gap-4 border-b border-[#eceef2] py-7 text-left transition-colors hover:bg-[#fafbfc] sm:grid-cols-[64px_1fr_auto] sm:items-center sm:px-3">
                  <span className="font-mono text-[11px] text-[#a2aab7]">{post.number}</span>
                  <div>
                    <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#275ee7]">{post.category}</div>
                    <h3 className="text-[18px] font-bold tracking-[-0.025em] text-[#253046] transition-colors group-hover:text-[#275ee7] sm:text-[20px]">{post.title}</h3>
                    <p className="mt-2 max-w-[700px] text-[13px] leading-6 text-[#7b8495]">{post.description}</p>
                  </div>
                  <div className="flex items-center gap-5 text-[11px] text-[#98a2b3] sm:pl-6">
                    <span>{post.date}</span>
                    <span>{post.read}</span>
                    <span className="grid size-8 place-items-center rounded-full border border-[#e2e5ea] text-[#667085] transition-all group-hover:border-[#275ee7] group-hover:bg-[#275ee7] group-hover:text-white"><ArrowUpRight /></span>
                  </div>
                </button>
              )) : (
                <div className="py-16 text-center text-sm text-[#98a2b3]">이 카테고리의 새 글을 준비하고 있습니다.</div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const toc = [
  { id: "problem", label: "1. 문제의 시작" },
  { id: "principles", label: "2. 설계 원칙 세우기" },
  { id: "architecture", label: "3. 새로운 아키텍처" },
  { id: "implementation", label: "4. 구현 세부사항" },
  { id: "result", label: "5. 결과와 회고" },
];

function ArticlePage({ onHome }: { onHome: () => void }) {
  const [activeId, setActiveId] = useState(toc[0].id);
  const [copied, setCopied] = useState(false);
  const [diagramSource, setDiagramSource] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.8] },
    );
    toc.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyCode = () => {
    navigator.clipboard?.writeText("export const store = createDomainStore({\\n  modules: [auth, workspace, editor],\\n  strategy: 'event-driven',\\n});");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <div className="border-b border-[#e7e9ee] bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-12 lg:px-8 lg:py-16">
          <button onClick={onHome} className="mb-8 flex items-center gap-2 text-[12px] font-semibold text-[#667085] transition-colors hover:text-[#275ee7]">
            <span aria-hidden="true">←</span> 전체 아티클
          </button>
          <div className="max-w-[850px]">
            <div className="mb-5 flex items-center gap-3 text-[12px] font-bold text-[#275ee7]">
              <span>Architecture</span><span className="size-1 rounded-full bg-[#cbd1da]" /><span className="font-medium text-[#98a2b3]">2025. 02. 18</span>
            </div>
            <h1 className="text-[38px] font-extrabold leading-[1.2] tracking-[-0.05em] text-[#172033] sm:text-[54px]">
              대규모 프론트엔드의<br />상태 관리를 다시 설계하기
            </h1>
            <p className="mt-6 max-w-[750px] text-[17px] leading-8 text-[#667085]">
              복잡한 전역 상태를 도메인 단위로 분리하고, 예측 가능한 데이터 흐름을 만드는 과정에서 배운 것들.
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-[#eceef2] pt-6">
              <div className="grid size-9 place-items-center rounded-full bg-[#e8edfb] text-[12px] font-bold text-[#275ee7]">HK</div>
              <div>
                <div className="text-[12px] font-bold text-[#344054]">한결 · Frontend Engineer</div>
                <div className="mt-0.5 text-[11px] text-[#98a2b3]">12분 소요</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-[1240px] grid-cols-1 px-5 lg:grid-cols-[180px_minmax(0,680px)_220px] lg:gap-12 lg:px-8">
        <aside className="hidden border-r border-[#eceef2] py-14 lg:block">
          <div className="sticky top-28 pr-7">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#98a2b3]">Categories</p>
            <div className="space-y-1 text-[12px]">
              {categories.slice(1).map((category) => (
                <button key={category} className={`flex w-full items-center justify-between rounded-md px-2 py-2 text-left font-medium ${category === "Architecture" ? "bg-[#edf2ff] text-[#275ee7]" : "text-[#667085] hover:bg-[#f4f5f7] hover:text-[#344054]"}`}>
                  {category}
                  {category === "Architecture" && <span className="size-1.5 rounded-full bg-[#275ee7]" />}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <article className="article-body min-w-0 py-12 lg:py-14">
          <div className="mb-10 rounded-xl border border-[#dfe4ee] bg-[#f7f9fd] p-5 lg:hidden">
            <label htmlFor="mobile-toc" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#7b8495]">On this page</label>
            <select id="mobile-toc" value={activeId} onChange={(event) => goTo(event.target.value)} className="w-full bg-transparent text-sm font-semibold text-[#344054] outline-none">
              {toc.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </div>

          <p className="lead">
            애플리케이션이 성장할수록 상태는 여러 화면과 기능 사이에 얽히기 시작합니다. 처음에는 간단했던 전역 스토어가 어느 순간 변경하기 두려운 거대한 객체가 되었습니다.
          </p>

          <section id="problem">
            <h2><span>01</span> 문제의 시작</h2>
            <p>
              기존 스토어에는 서버 데이터, UI 상태, 사용자 입력이 구분 없이 함께 있었습니다. 하나의 액션이 예상하지 못한 여러 화면을 갱신했고, 데이터의 소유권을 파악하는 데 많은 시간이 들었습니다.
            </p>
            <blockquote>
              상태 관리의 핵심은 도구가 아니라, 데이터의 소유권과 변경 경로를 명확하게 만드는 것입니다.
            </blockquote>
            <p>우리는 먼저 모든 상태를 나열하고 수명과 변경 주체를 기준으로 분류했습니다. 이 작은 작업이 이후 설계의 기준점이 되었습니다.</p>
          </section>

          <section id="principles">
            <h2><span>02</span> 설계 원칙 세우기</h2>
            <p>새 구조는 아래 세 가지 원칙을 중심으로 설계했습니다. 팀의 모든 결정은 이 원칙으로 돌아와 검토했습니다.</p>
            <ul>
              <li><strong>도메인 응집도:</strong> 함께 변경되는 상태와 로직은 같은 경계 안에 둡니다.</li>
              <li><strong>단방향 흐름:</strong> 이벤트에서 상태, 상태에서 뷰로 이어지는 방향을 지킵니다.</li>
              <li><strong>관찰 가능성:</strong> 모든 중요한 변경은 이름이 있는 이벤트로 추적할 수 있어야 합니다.</li>
            </ul>
          </section>

          <section id="architecture">
            <h2><span>03</span> 새로운 아키텍처</h2>
            <p>화면이 직접 전역 상태를 수정하는 대신, 도메인 이벤트를 발행하도록 변경했습니다. 각 모듈은 자신이 소유한 이벤트만 처리하고 셀렉터를 통해 읽기 모델을 제공합니다.</p>
            <div className="diagram">
              <div className="diagram-header">
                <div><span className="dot bg-[#ef6a5b]" /><span className="dot bg-[#e8b64f]" /><span className="dot bg-[#57b781]" /></div>
                <button onClick={() => setDiagramSource(!diagramSource)}>{diagramSource ? "Diagram" : "View source"}</button>
              </div>
              {diagramSource ? (
                <pre className="mermaid-source">{`flowchart LR
  A[UI Event] --> B[Domain Action]
  B --> C[Store]
  C --> D[Selector]
  D --> E[View]`}</pre>
              ) : (
                <div className="diagram-canvas">
                  <div className="node">UI Event<small>interaction</small></div><span className="arrow">→</span>
                  <div className="node accent">Domain<small>action</small></div><span className="arrow">→</span>
                  <div className="node">Store<small>state</small></div><span className="arrow">→</span>
                  <div className="node">View<small>selector</small></div>
                </div>
              )}
              <div className="diagram-caption">Mermaid · 단방향 데이터 흐름</div>
            </div>
          </section>

          <section id="implementation">
            <h2><span>04</span> 구현 세부사항</h2>
            <p>도메인 모듈은 상태, 이벤트 처리기, 셀렉터를 하나의 단위로 노출합니다. 외부에서는 이 공개 인터페이스를 통해서만 모듈과 통신합니다.</p>
            <div className="code-block">
              <div className="code-header"><span>store.ts</span><button onClick={copyCode}><CopyIcon />{copied ? "복사됨" : "복사"}</button></div>
              <pre><code><span className="code-purple">export const</span> store = <span className="code-blue">createDomainStore</span>({"{"}
{"\n"}  modules: [auth, workspace, editor],
{"\n"}  strategy: <span className="code-green">&apos;event-driven&apos;</span>,
{"\n"}{"}"});</code></pre>
            </div>
            <p>모듈 간 직접 참조를 피하면서 테스트 범위도 자연스럽게 줄었습니다. 각 도메인을 독립적으로 실행하고 이벤트 입출력만 검증할 수 있게 되었습니다.</p>
          </section>

          <section id="result">
            <h2><span>05</span> 결과와 회고</h2>
            <p>마이그레이션 이후 상태 관련 회귀 버그는 분기 대비 38% 감소했고, 새 기능의 평균 리뷰 시간도 짧아졌습니다. 무엇보다 변경의 영향 범위를 팀이 빠르게 설명할 수 있게 되었습니다.</p>
            <div className="my-8 grid grid-cols-3 gap-3">
              {[["−38%", "상태 관련 버그"], ["2.4×", "테스트 실행 속도"], ["−31%", "평균 리뷰 시간"]].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-[#e3e6eb] bg-white p-4">
                  <div className="text-xl font-bold tracking-[-0.04em] text-[#275ee7]">{value}</div>
                  <div className="mt-1 text-[10px] leading-4 text-[#7b8495]">{label}</div>
                </div>
              ))}
            </div>
            <p>좋은 상태 관리는 라이브러리 선택보다 경계를 합의하는 일에 가깝습니다. 완벽한 구조를 한 번에 만들기보다, 팀이 이해할 수 있는 원칙을 세우고 조금씩 이동하는 것을 권합니다.</p>
          </section>
        </article>

        <aside className="hidden py-14 lg:block">
          <div className="sticky top-28">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#98a2b3]">On this page</p>
            <nav className="border-l border-[#dfe3e9]" aria-label="이 글의 목차">
              {toc.map((item) => (
                <button key={item.id} onClick={() => goTo(item.id)} className={`-ml-px block w-full border-l px-4 py-2.5 text-left text-[12px] leading-5 transition-colors ${activeId === item.id ? "border-[#275ee7] font-bold text-[#275ee7]" : "border-transparent font-medium text-[#7b8495] hover:text-[#344054]"}`}>
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-8 border-t border-[#eceef2] pt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#a0a7b3]">Share</p>
              <div className="mt-3 flex gap-2">
                {["in", "X", "↗"].map((label) => <button key={label} className="grid size-8 place-items-center rounded-lg border border-[#e1e4e9] text-[11px] font-bold text-[#667085] hover:border-[#aeb5c0] hover:text-[#172033]">{label}</button>)}
              </div>
            </div>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#e4e7ec] bg-[#f6f7f9]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-8 text-[11px] text-[#8a93a2] sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <span>© 2025 DVLPR.LOG — Notes on building software.</span>
        <div className="flex gap-5"><a href="#">RSS</a><a href="#">GitHub</a><a href="#">LinkedIn</a></div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState<"home" | "article">("home");
  const handlers = useMemo(() => ({
    home: () => { setPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); },
    article: () => { setPage("article"); window.scrollTo(0, 0); },
  }), []);

  return (
    <div className="min-h-screen bg-[#fbfbfc] text-[#344054]">
      <Header onHome={handlers.home} onArticle={handlers.article} />
      {page === "home" ? <HomePage onOpen={handlers.article} /> : <ArticlePage onHome={handlers.home} />}
    </div>
  );
}
