import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import styles from "./page.module.css";

const skills = ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "UI Motion", "Design Systems"];

const timeline = [
  {
    year: "Now",
    title: "Creative Developer",
    body: "정적인 화면보다 사용자의 움직임에 반응하는 웹 경험을 연구하고 만듭니다.",
  },
  {
    year: "Focus",
    title: "3D Web & Portfolio",
    body: "웹 성능, 인터랙션, 3D 오브젝트를 조합해 기억에 남는 첫 화면을 설계합니다.",
  },
  {
    year: "Next",
    title: "Writing & Case Studies",
    body: "작업 과정과 배운 점을 블로그와 케이스 스터디로 정리할 예정입니다.",
  },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <SiteHeader />

      <section className={`${styles.pageHero} shell`} aria-labelledby="about-page-title">
        <p className={styles.sectionIndex}>02 / About</p>
        <h1 id="about-page-title">
          코드와 움직임으로
          <br />
          오래 남는 경험을 만듭니다.
        </h1>
        <p>
          저는 Next.js 기반의 구조적인 프론트엔드와 Three.js 기반의 입체적인 인터랙션을
          결합해 개인과 브랜드의 개성을 보여주는 웹사이트를 만드는 데 관심이 있습니다.
        </p>
      </section>

      <section className={`${styles.splitSection} shell`}>
        <div>
          <p className={styles.sectionIndex}>Philosophy</p>
          <h2>좋은 웹은 빠르고, 분명하고, 조금은 놀라워야 한다고 생각합니다.</h2>
        </div>
        <p>
          사용자가 처음 마주하는 장면은 짧지만 강합니다. 그래서 저는 타이포그래피,
          여백, 미세한 모션, 3D 오브젝트가 함께 작동하는 화면을 좋아합니다. 기술은
          장식이 아니라 메시지를 더 선명하게 만드는 도구라고 봅니다.
        </p>
      </section>

      <section className={`${styles.skillPanel} shell`} aria-label="기술 스택">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </section>

      <section className={`${styles.timeline} shell`} aria-label="소개 타임라인">
        {timeline.map((item) => (
          <article key={item.title}>
            <span>{item.year}</span>
            <div>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className={`${styles.pageCta} shell`}>
        <p>함께 만들기</p>
        <h2>기술과 분위기를 모두 챙기는 웹사이트가 필요하다면 편하게 연락해 주세요.</h2>
        <Link href="/contact">Contact로 이동</Link>
      </section>
    </main>
  );
}
