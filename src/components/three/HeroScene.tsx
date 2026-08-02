"use client";

import dynamic from "next/dynamic";
import styles from "./HeroScene.module.css";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <div className={styles.fallback} />,
});

export default function HeroScene() {
  return <SceneCanvas />;
}
