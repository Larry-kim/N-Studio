import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import HeroScene from '@/components/three/HeroScene';
import styles from './page.module.css';

const ArrowUpRight = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" />
  </svg>
);

export default function Home() {
  return (
    <main>
      <section className={styles.hero} id="home" aria-labelledby="hero-title">
        <div className={styles.sceneLayer} aria-hidden="true">
          <HeroScene />
        </div>
        <div className={styles.noise} aria-hidden="true" />
        <div
          className={`${styles.ambient} ${styles.ambientOne}`}
          aria-hidden="true"
        />
        <div
          className={`${styles.ambient} ${styles.ambientTwo}`}
          aria-hidden="true"
        />

        <SiteHeader homeLink="/" />

        <div className={`${styles.heroContent} shell`}>
          <div className={styles.eyebrow}>
            <span>Creative developer</span>
            <span className={styles.eyebrowLine} />
            <span>Seoul · KR</span>
          </div>
          <h1 className={styles.title} id="hero-title">
            DIGITAL
            <span className={styles.titleRow}>
              <em>EXPERIENCES</em>
              <small>01—26</small>
            </span>
            <span className={styles.outline}>WITH DEPTH.</span>
          </h1>
          <div className={styles.heroBottom}>
            <p>
              코드, 움직임, 그리고 3D를 엮어
              <br />
              오래 기억되는 디지털 경험을 만듭니다.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primaryAction} href="/work">
                프로젝트 보기
                <ArrowUpRight />
              </Link>
              <Link className={styles.textAction} href="/about">
                더 알아보기
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.sideNote} aria-hidden="true">
          SCROLL TO EXPLORE
        </div>
        <a
          className={styles.scrollCue}
          href="#preview"
          aria-label="미리보기 영역으로 스크롤"
        >
          <span>Scroll</span>
          <span className={styles.scrollLine}>
            <i />
          </span>
        </a>
      </section>

      <section
        className={`${styles.previewSection} shell`}
        id="preview"
        aria-labelledby="work-title"
      >
        <p className={styles.sectionIndex}>01 / Selected pages</p>
        <div>
          <h2 id="work-title">
            다음 장면은
            <br />
            당신의 작업입니다.
          </h2>
          <p>
            Work, About, Contact 페이지를 추가했습니다. 프로젝트, 소개, 연락
            흐름을 따라가며 포트폴리오의 기본 골격을 확인할 수 있습니다.
          </p>
          <div className={styles.previewLinks}>
            <Link href="/work">Work 살펴보기</Link>
            <Link href="/about">About 읽기</Link>
            <Link href="/contact">Contact 이동</Link>
          </div>
        </div>
      </section>

      <section
        className={`${styles.aboutSection} shell`}
        aria-label="핵심 역량"
      >
        <span>Strategy</span>
        <span>Design</span>
        <span>Development</span>
        <span>3D</span>
      </section>
    </main>
  );
}
