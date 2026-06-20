// import Link from "next/link";

// export default function Nav() {
//   return (
//     <nav style={{ display: "flex", gap: "16px", marginBottom: "1rem",alignItems:"center" }}>
//       <Link href="/">Home</Link>
//       <Link href="/about">About</Link>
//     </nav>
//   );
// }


import Link from "next/link";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.link}>Home</Link>
      <Link href="/about" className={styles.link}>About</Link>
    </nav>
  );
}