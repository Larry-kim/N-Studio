import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import styles from "./page.module.css";

const projects = [
  {
    title: "3D Portfolio Hero",
    type: "Interactive Web",
    description: "Next.js와 Three.js를 활용해 첫인상을 만드는 몰입형 3D Hero 섹션.",
    stack: ["Next.js", "Three.js", "R3F"],
  },
  {
    title: "Spatial Blog System",
    type: "Content Platform",
    description: "글, 작업 기록, 실험 노트를 한 곳에서 보여주는 개인 블로그 구조.",
    stack: ["App Router", "MDX", "Design System"],
  },
  {
    title: "Motion Landing Page",
    type: "Brand Experience",
    description: "스크롤, 타이포그래피, 미세한 모션으로 브랜드의 분위기를 전달하는 랜딩 페이지.",
    stack: ["React", "CSS Motion", "UX"],
  },
];

export default function WorkPage() {
  return (
    <main className={styles.page}>
      <SiteHeader />

      <section className={`${styles.pageHero} shell`} aria-labelledby="work-page-title">
        <p className={styles.sectionIndex}>01 / Work</p>
        <h1 id="work-page-title">
          깊이 있는 화면을
          <br />
          실제 결과물로 바꿉니다.
        </h1>
        <p>
          이 페이지는 대표 프로젝트를 보여주는 공간입니다. 현재는 샘플 프로젝트로 구성했고,
          이후 실제 작업물, GitHub 링크, 배포 링크, 케이스 스터디를 붙이면 됩니다.
        </p>
      </section>

      <section className={`${styles.projectGrid} shell`} aria-label="대표 프로젝트">
        {projects.map((project, index) => (
          <article className={styles.projectCard} key={project.title}>
            <span className={styles.cardIndex}>0{index + 1}</span>
            <p>{project.type}</p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className={styles.tagList}>
              {project.stack.map((stack) => (
                <span key={stack}>{stack}</span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className={`${styles.pageCta} shell`}>
        <p>다음 단계</p>
        <h2>프로젝트 상세 페이지와 실제 링크를 연결해 포트폴리오 완성도를 높일 수 있어요.</h2>
        <Link href="/contact">협업 문의하기</Link>
      </section>
    </main>
  );
}
