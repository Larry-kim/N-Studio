import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import styles from "./page.module.css";

const contactTypes = [
  "포트폴리오 / 개인 브랜딩 웹사이트",
  "3D Hero 또는 인터랙티브 랜딩 페이지",
  "프론트엔드 개발 협업",
  "블로그와 케이스 스터디 시스템",
];

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <SiteHeader />

      <section className={`${styles.pageHero} shell`} aria-labelledby="contact-page-title">
        <p className={styles.sectionIndex}>03 / Contact</p>
        <h1 id="contact-page-title">
          좋은 아이디어는
          <br />
          짧은 메시지에서 시작됩니다.
        </h1>
        <p>
          프로젝트 제안, 협업 문의, 포트폴리오 피드백, 기술 대화 모두 환영합니다.
          지금은 예시 연락처를 넣어두었으니 실제 이메일과 소셜 링크로 교체하면 됩니다.
        </p>
      </section>

      <section className={`${styles.contactLayout} shell`}>
        <div className={styles.contactCard}>
          <p className={styles.sectionIndex}>Direct</p>
          <h2>hello@example.com</h2>
          <p>보통 1~2일 안에 답장한다는 안내를 넣으면 방문자가 연락하기 더 편해집니다.</p>
          <a className={styles.primaryAction} href="mailto:hello@example.com">
            이메일 보내기
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 15 15 5M7 5h8v8" />
            </svg>
          </a>
        </div>

        <div className={`${styles.contactCard} ${styles.mutedCard}`}>
          <p className={styles.sectionIndex}>Open for</p>
          <ul>
            {contactTypes.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.socialStrip} shell`} aria-label="소셜 링크">
        <Link href="https://github.com" target="_blank">
          GitHub
        </Link>
        <Link href="https://www.linkedin.com" target="_blank">
          LinkedIn
        </Link>
        <Link href="/work">View Work</Link>
      </section>
    </main>
  );
}
