import './App.css'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import {
  FaBars,
  FaTimes,
  FaDownload,
  FaIndustry,
  FaShoppingCart,
  FaFileSignature,
  FaUserCog,
  FaFileInvoiceDollar,
  FaParking,
  FaServer,
  FaDatabase,
  FaCode,
  FaClock,
  FaNetworkWired,
  FaTools,
  FaSyncAlt,
  FaSearch,
  FaEnvelope,
  FaGithub,
  FaExternalLinkAlt,
} from 'react-icons/fa'

const navItems = [
  ['home', 'Home'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['troubleshooting', 'Troubleshooting'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.28 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => sections.forEach((section) => observer.unobserve(section))
  }, [])

  return (
    <div className="app">
      <header className="header">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <strong>JYH</strong>
          <span>Backend Developer</span>
        </a>

        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="주 메뉴">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="resume-button" href="/resume.pdf" target="_blank" rel="noreferrer">
          <FaDownload />
          이력서 다운로드
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      <main>
        <section id="home" className="section hero">
          <div className="hero-copy">
            <p className="section-kicker">BACKEND ENGINEER</p>
            <div className="hero-title">
              <h1>진영환</h1>
              <p className="hero-role">Backend Developer</p>
            </div>
            <p className="hero-lead">
              Java / Spring 기반으로 이커머스, 제조, 전자계약 등 다양한 도메인의 시스템을 개발하고 운영해왔습니다.
            </p>
            <p className="hero-sub">
              API 개발, 외부 시스템 연동, Batch/Scheduler, 데이터 처리와 운영 장애 대응 경험을 바탕으로 기능 구현 이후의 운영까지 고려하는 백엔드 개발을 해왔습니다.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">프로젝트 보기</a>
              <a className="button" href="https://github.com/jinyounghwan" target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>
              <a className="button" href="#contact">
                <FaEnvelope /> Contact
              </a>
              <a className="button" href="/resume.pdf" target="_blank" rel="noreferrer">
                <FaDownload /> 이력서 보기
              </a>
              <a className="button" href="/career-description.pdf" target="_blank" rel="noreferrer">
                <FaDownload /> 경력기술서 보기
              </a>
            </div>

            <dl className="hero-stats">
              <div>
                <dt>Experience</dt>
                <dd>4년 11개월</dd>
                <span>백엔드 개발 경력</span>
              </div>
              <div>
                <dt>Main Stack</dt>
                <dd>Java / Spring</dd>
                <span>주요 기술 스택</span>
              </div>
              <div>
                <dt>Core</dt>
                <dd>API · Batch · 운영</dd>
                <span>핵심 경험 영역</span>
              </div>
            </dl>
          </div>

          <div className="architecture">
            <div className="arch-label">Architecture Experience</div>
            <div className="arch-flow">
              <div className="arch-node">
                <FaCode />
                <strong>Client</strong>
                <span>Web / Mobile</span>
              </div>
              <span className="arch-arrow">→</span>
              <div className="arch-node">
                <FaNetworkWired />
                <strong>Nginx</strong>
                <span>Reverse Proxy</span>
              </div>
              <span className="arch-arrow">→</span>
              <div className="arch-group">
                <small>Application Layer</small>
                <div className="arch-node wide">
                  <FaServer />
                  <strong>Spring Boot</strong>
                  <span>REST API</span>
                </div>
                <div className="arch-node wide">
                  <FaClock />
                  <strong>Batch / Scheduler</strong>
                  <span>자동 처리 · 동기화</span>
                </div>
              </div>
              <span className="arch-arrow">→</span>
              <div className="arch-group">
                <small>Data Layer</small>
                <div className="arch-node wide">
                  <FaDatabase />
                  <strong>RDBMS</strong>
                  <span>Oracle / MySQL</span>
                </div>
                <div className="arch-node wide">
                  <FaSyncAlt />
                  <strong>External System</strong>
                  <span>API / Data Sync</span>
                </div>
              </div>
            </div>
            <p className="arch-caption">
              요청 → 연동 → 처리 → 저장까지 이어지는 데이터 흐름을 기준으로 시스템을 봅니다.
            </p>
          </div>
        </section>

        <section className="quick-links section" aria-label="포트폴리오 바로가기">
          <a href="#experience">
            <strong>Experience</strong>
            <span>경력과 담당 업무</span>
            <b>→</b>
          </a>
          <a href="#projects">
            <strong>Projects</strong>
            <span>프로젝트와 실제 기여</span>
            <b>→</b>
          </a>
          <a href="#troubleshooting">
            <strong>Troubleshooting</strong>
            <span>운영 문제 해결 사례</span>
            <b>→</b>
          </a>
          <a href="#contact">
            <strong>Contact</strong>
            <span>연락처와 문서</span>
            <b>→</b>
          </a>
        </section>

        <section id="experience" className="section content-section">
          <SectionIntro
            kicker="EXPERIENCE"
            title="경력"
            body="개발부터 운영, 장애 대응까지 실제 서비스 흐름을 경험했습니다."
          />

          <div className="experience-list detailed">
            <article className="experience-detail">
              <div className="experience-topline">
                <div className="experience-period">
                  <strong>2023.01 — 2026.09</strong>
                  <span>3년 9개월</span>
                </div>

                <div className="experience-company">
                  <h3>드제이</h3>
                  <p>시스템개발본부 · 책임연구원</p>
                </div>

                <div className="experience-role">
                  <span>Backend Developer</span>
                </div>
              </div>

              <div className="experience-detail-body">
                <p className="experience-intro">
                  제조, 이커머스, 전자계약, 사내 업무 시스템에서 Java/Spring 기반 백엔드 개발과 운영을 담당했습니다.
                  기능 개발뿐 아니라 외부 시스템 연동, 배치 처리, 서버 운영과 장애 대응까지 경험했습니다.
                </p>

                <ul className="experience-points">
                  <li>REST API 및 외부 시스템 연동 개발</li>
                  <li>Batch / Scheduler 기반 반복 업무 자동화</li>
                  <li>Oracle · MySQL · MariaDB 기반 데이터 처리 및 SQL 작성</li>
                  <li>JEUS / Tomcat 운영, 로그 분석 및 장애 원인 대응</li>
                </ul>

                <div className="experience-stack">
                  <span>Java</span>
                  <span>Spring Boot</span>
                  <span>Oracle</span>
                  <span>MariaDB</span>
                  <span>Batch</span>
                  <span>REST API</span>
                  <span>JEUS</span>
                </div>
              </div>
            </article>

            <article className="experience-detail">
              <div className="experience-topline">
                <div className="experience-period">
                  <strong>2021.10 — 2022.11</strong>
                  <span>1년 2개월</span>
                </div>

                <div className="experience-company">
                  <h3>기웅정보통신</h3>
                  <p>솔루션개발팀 · 사원</p>
                </div>

                <div className="experience-role">
                  <span>Web Developer</span>
                </div>
              </div>

              <div className="experience-detail-body">
                <p className="experience-intro">
                  전자세금계산서 발행 서비스와 ERP 시스템을 개발했습니다.
                  인증서 기반 처리, 대용량 발행 프로세스, 시스템 간 인터페이스 연동과 운영 개선 업무를 수행했습니다.
                </p>

                <ul className="experience-points">
                  <li>전자세금계산서 발행 서비스 백엔드 기능 개발</li>
                  <li>인증서 관련 로직 및 API 개발</li>
                  <li>대용량 발행 처리 및 ERP 시스템 연동</li>
                  <li>SQL 및 호출 구조 개선, 운영 로그 분석</li>
                </ul>

                <div className="experience-stack">
                  <span>Java</span>
                  <span>Spring</span>
                  <span>Spring Boot</span>
                  <span>MSSQL</span>
                  <span>ERP</span>
                  <span>Interface</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="projects" className="section content-section">
          <SectionIntro
            kicker="PROJECTS"
            title="주요 프로젝트"
            body="직접 맡았던 역할과 구현 내용을 중심으로 정리했습니다."
          />

          <div className="project-list">
            <ProjectCard
              icon={<FaIndustry />}
              company="드제이"
              kind="Manufacturing"
              title="삼성SDI mEMS / mMES"
              description="제조 현장에서 사용하는 모바일 연동 시스템의 백엔드 개발과 운영을 담당했습니다. REST API, 데이터 처리, 화면 기능 개선뿐 아니라 JEUS/Tomcat 환경의 서버 운영과 로그·메모리·DB 커넥션 관련 이슈를 확인하며 서비스 안정화 업무를 수행했습니다."
              contributions={[
                '모바일 연동 REST API 개발 및 기존 기능 개선',
                '다계정·PDA·대용량 업로드 관련 기능 개발과 운영',
                'Oracle SQL 작성 및 운영 데이터 확인',
                'JEUS/Tomcat 서버 운영과 장애 원인 분석',
              ]}
              tags={['Java', 'Spring', 'Oracle', 'MyBatis', 'JEUS']}
            />

            <ProjectCard
              icon={<FaShoppingCart />}
              company="드제이"
              kind="E-Commerce"
              title="넷마블 힐러비 DNA"
              description="DNA 채취 후 상품을 구매하는 이커머스 서비스에서 주문·배송 처리 기능을 개발했습니다. 주문 상태에 따라 반복 업무가 자동으로 처리되도록 Batch/Scheduler를 구성하고, 외부 택배사 API를 연동해 주문과 배송 상태가 이어지도록 구현했습니다."
              contributions={[
                '주문·배송 Batch 및 Scheduler 개발',
                '외부 배송 API 기반 주문 처리 프로세스 구현',
                '주문 상태별 처리 로직과 예외 흐름 개발',
                'JSP 화면 기능 수정 및 고객사·외부 업체 협업',
              ]}
              tags={['Java', 'Spring Boot', 'MySQL', 'Batch', 'REST API']}
            />

            <ProjectCard
              icon={<FaFileSignature />}
              company="드제이"
              kind="e-Contract"
              title="ECS 연봉계약시스템"
              description="사내 연봉계약 업무를 전자화한 시스템으로 백엔드와 화면 기능을 함께 개발했습니다. 외부 전자서명 API를 연동하고 계약 생성부터 서명 상태 확인까지의 업무 흐름을 구현해 기존 업무가 시스템에서 처리될 수 있도록 기능을 개선했습니다."
              contributions={[
                '외부 전자서명 API 연동 및 계약 상태 처리',
                '백엔드·프론트엔드 기능 개발',
                '외부 시스템 인터페이스 구현',
                '업무 프로세스 및 화면 기능 개선',
              ]}
              tags={['Java', 'Spring Boot', 'MariaDB', 'Thymeleaf', 'JavaScript']}
            />

            <ProjectCard
              icon={<FaUserCog />}
              company="드제이"
              kind="Web Service"
              title="42dot 어드민 / 유저 사이트"
              description="어드민과 사용자 사이트 구축 프로젝트에서 API와 화면 기능을 개발했습니다. 요구사항에 맞춰 기능을 구현하고 수정하면서 협력 업체 및 팀원과 일정과 인터페이스를 조율했습니다."
              contributions={[
                '어드민 / 사용자 사이트 API 개발',
                '화면 기능 구현 및 요구사항 반영',
                '기능 수정 및 화면 개발',
                '협력 업체 및 팀 커뮤니케이션',
              ]}
              tags={['Java', 'Spring Boot', 'MySQL', 'Thymeleaf', 'JavaScript']}
            />

            <ProjectCard
              icon={<FaFileInvoiceDollar />}
              company="기웅정보통신"
              kind="ERP / Tax Invoice"
              title="XPERP / BillMATE"
              description="전자세금계산서 발행 서비스와 ERP 시스템을 개발했습니다. 인증서 관련 로직과 API, 대용량 전자세금계산서 발행 프로세스, ERP 연동 기능을 구현하고 운영 로그와 SQL을 확인하며 처리 구조를 개선했습니다."
              contributions={[
                '전자세금계산서 발행 서비스 백엔드 개발',
                '인증서 관련 로직 및 API 개발',
                '대용량 발행 프로세스와 ERP 인터페이스 구현',
                '쿼리·호출 방식 개선 및 운영 로그 분석',
              ]}
              tags={['Java', 'Spring', 'Spring Boot', 'MSSQL', 'JavaScript']}
            />


          </div>
        </section>

        <section className="section personal-section">
          <div className="personal-heading">
            <div>
              <p className="section-kicker">PERSONAL PROJECT</p>
              <h2>ParkEasy</h2>
              <p>직접 기획하고 개발부터 배포·운영까지 진행한 개인 프로젝트입니다.</p>
            </div>
            <div className="personal-heading-links">
              <a href="https://parkeasy.kr" target="_blank" rel="noreferrer">
                Live Demo <FaExternalLinkAlt />
              </a>
              <a href="https://github.com/jinyounghwan/parkeasy" target="_blank" rel="noreferrer">
                GitHub <FaGithub />
              </a>
            </div>
          </div>

          <article className="personal-showcase">
            <div className="personal-copy">
              <div className="project-meta">
                <span>Parking Search Service</span>
                <b>2026</b>
              </div>
              <h3>공공데이터 기반 주변 주차장 검색 서비스</h3>
              <p>
                공공 주차장 데이터를 수집·정제해 내부 DB에 저장하고, 사용자의 위치를 기준으로 주변 주차장을 조회하는 서비스입니다.
                Spring Boot API와 Batch/Scheduler를 구성하고 AWS Lightsail에 배포했으며, Nginx Reverse Proxy,
                HTTPS, systemd 기반 백엔드 운영까지 직접 구성했습니다.
              </p>

              <div className="personal-points">
                <div><strong>01</strong><span>공공데이터 페이지 단위 수집·동기화 및 실패 구간 재처리</span></div>
                <div><strong>02</strong><span>위치 기반 주변 주차장 조회 API와 관련 데이터 일괄 조회</span></div>
                <div><strong>03</strong><span>AWS Lightsail · Nginx · HTTPS · systemd 직접 구성</span></div>
                <div><strong>04</strong><span>프론트 정적 서비스와 백엔드 API 분리 운영</span></div>
              </div>

              <ChipRow items={['Java 17', 'Spring Boot', 'JPA', 'MySQL', 'AWS Lightsail', 'Nginx']} />
            </div>

            <div className="personal-visual">
              <div className="desktop-shot">
                <img src="/images/parkeasy-main.png" alt="ParkEasy 데스크톱 서비스 화면" />
              </div>
              <div className="mobile-shot">
                <img src="/images/parkeasy-mobile.png" alt="ParkEasy 모바일 서비스 화면" />
              </div>
            </div>
          </article>
        </section>

        <section id="troubleshooting" className="section content-section">
          <SectionIntro
            kicker="TROUBLESHOOTING"
            title="문제 해결 경험"
            body="운영 중 발생한 문제를 로그, 데이터, 서버 환경까지 범위를 넓혀 확인해왔습니다."
          />

          <div className="case-list">
            <article className="case-row">
              <div className="case-index">01</div>
              <div className="case-type"><FaSyncAlt /><span>DATA SYNC</span></div>
              <div className="case-main">
                <h3>대량 공공데이터 수집 실패 복구</h3>
                <p>특정 페이지 실패 시 전체 동기화를 처음부터 다시 수행해야 했던 구조를 페이지 단위 처리와 진행 상태 저장 방식으로 변경했습니다.</p>
              </div>
              <div className="case-result">
                <strong>개선</strong>
                <span>실패 구간만 재처리할 수 있도록 Retry 구조 적용</span>
              </div>
            </article>

            <article className="case-row">
              <div className="case-index">02</div>
              <div className="case-type"><FaSearch /><span>QUERY</span></div>
              <div className="case-main">
                <h3>주변 주차장 조회 구조 개선</h3>
                <p>시설별 운영정보와 실시간 정보를 개별 조회하던 구조를 시설 ID 목록 기준의 일괄 조회 방식으로 변경했습니다.</p>
              </div>
              <div className="case-result">
                <strong>개선</strong>
                <span>불필요한 반복 조회와 Query 증가 가능성 축소</span>
              </div>
            </article>

            <article className="case-row">
              <div className="case-index">03</div>
              <div className="case-type"><FaNetworkWired /><span>NETWORK</span></div>
              <div className="case-main">
                <h3>외부 HTTPS API 서버 통신 문제</h3>
                <p>로컬에서는 정상 동작하지만 운영 서버에서만 실패하는 문제를 애플리케이션 코드 밖의 네트워크 경로까지 범위를 넓혀 추적했습니다.</p>
              </div>
              <div className="case-result">
                <strong>분석 범위</strong>
                <span>Proxy · 방화벽 · 서버 네트워크 경로 확인</span>
              </div>
            </article>

            <article className="case-row">
              <div className="case-index">04</div>
              <div className="case-type"><FaServer /><span>OPERATION</span></div>
              <div className="case-main">
                <h3>운영 서버 장애 원인 분석</h3>
                <p>간헐적인 서버 다운과 응답 이상 현상에 대해 로그, 메모리 사용량, 애플리케이션 상태와 운영 설정을 함께 확인했습니다.</p>
              </div>
              <div className="case-result">
                <strong>대응 방식</strong>
                <span>단순 재기동보다 원인 추적 중심으로 대응</span>
              </div>
            </article>
          </div>
        </section>

        <section id="skills" className="section content-section skills-section">
          <SectionIntro
            kicker="SKILLS"
            title="기술 스택"
            body="실무 사용 경험과 개인 프로젝트 경험이 섞여 보이지 않도록 구분했습니다."
          />

          <div className="skill-board">
            <article>
              <div className="skill-heading"><FaCode /><h3>Backend</h3></div>
              <div className="skill-tags">
                <span>Java 8 / 17</span>
                <span>Spring</span>
                <span>Spring Boot</span>
                <span>Spring MVC</span>
                <span>MyBatis</span>
                <span>JPA</span>
              </div>
            </article>

            <article>
              <div className="skill-heading"><FaDatabase /><h3>Database</h3></div>
              <div className="skill-tags">
                <span>Oracle</span>
                <span>MySQL</span>
                <span>MariaDB</span>
                <span>MSSQL</span>
                <span>SQL</span>
              </div>
            </article>

            <article>
              <div className="skill-heading"><FaServer /><h3>Infra / Server</h3></div>
              <div className="skill-tags">
                <span>Linux</span>
                <span>JEUS</span>
                <span>Tomcat</span>
                <span>Nginx</span>
                <span>AWS Lightsail</span>
              </div>
            </article>

            <article>
              <div className="skill-heading"><FaTools /><h3>Tools</h3></div>
              <div className="skill-tags">
                <span>Git</span>
                <span>Maven</span>
                <span>Gradle</span>
                <span>DBeaver</span>
                <span>Postman</span>
                <span>Jira</span>
              </div>
            </article>
          </div>
        </section>
      </main>

      <section id="contact" className="contact">
        <div className="contact-inner">
          <div>
            <p className="section-kicker">CONTACT</p>
            <h2>
              백엔드 개발 포지션과
              <br />
              프로젝트 관련 문의를 기다립니다.
            </h2>
            <p>
              Java/Spring 기반 개발과 운영 경험을 바탕으로 새로운 환경에서도 빠르게 업무를 파악하고 기여하겠습니다.
            </p>
          </div>

          <div className="contact-links">
            <a href="mailto:dudghksdl45@gmail.com">
              <FaEnvelope /> dudghksdl45@gmail.com
            </a>
            <a href="https://github.com/jinyounghwan" target="_blank" rel="noreferrer">
              <FaGithub /> github.com/jinyounghwan
            </a>
            <a href="https://parkeasy.kr" target="_blank" rel="noreferrer">
              <FaExternalLinkAlt /> parkeasy.kr
            </a>
            <a className="contact-resume" href="/resume.pdf" target="_blank" rel="noreferrer">
              <FaDownload /> 이력서 다운로드
            </a>
          </div>
        </div>

        <footer>© 2026 Jin Younghwan · Backend Developer</footer>
      </section>
    </div>
  )
}

function SectionIntro({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="section-side">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  )
}

function ChipRow({ items }: { items: string[] }) {
  return (
    <div className="chip-row">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  )
}

function ProjectCard({
  icon,
  company,
  kind,
  title,
  description,
  contributions,
  tags,
}: {
  icon: ReactNode
  company: string
  kind: string
  title: string
  description: string
  contributions: string[]
  tags: string[]
}) {
  return (
    <article className="project-card">
      <div className="project-icon">{icon}</div>
      <div className="project-main">
        <div className="project-meta">
          <span>{company}</span>
          <b>{kind}</b>
        </div>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <div className="project-contribution">
          <strong>주요 기여</strong>
          <ul>
            {contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <ChipRow items={tags} />
      </div>
    </article>
  )
}

function Trouble({
  icon,
  type,
  title,
  problem,
  solution,
}: {
  icon: ReactNode
  type: string
  title: string
  problem: string
  solution: string
}) {
  return (
    <article className="trouble-card">
      <div className="trouble-icon">{icon}</div>
      <div>
        <span>{type}</span>
        <h3>{title}</h3>
        <p>
          <b>문제</b> {problem}
        </p>
        <p>
          <b>개선</b> {solution}
        </p>
      </div>
    </article>
  )
}

export default App
