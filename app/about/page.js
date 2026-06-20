
// "use client";

// import { useEffect, useState } from "react";
// import styles from "./about.module.css";

// export default function AboutPage() {
//   const images = [
//     "/CHAMPS.webp",
//     "/CHAMPIII.jpeg",
//     "/CHAMPEE.jpeg",
//     "/CHAMPIONS.jpeg",
  
//   ];

//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % images.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <main className={styles.page}>
//       <section className={styles.slideshow}>
//         {images.map((img, i) => (
//           <img
//             key={img}
//             src={img}
//             alt="Arsenal moment"
//             className={`${styles.slideImg} ${i === index ? styles.active : ""}`}
//           />
//         ))}
//         <div className={styles.overlay} />
//         <div className={styles.heroText}>
//           <h1>About Arsenal</h1>
//         </div>
//       </section>

//       <section className={styles.textSection}>
//         <div className={styles.card}>
//           <h2>Why Arsenal?</h2>
//           <p>
//             People often ask why Arsenal is my favorite football club. For me,
//             it's more than trophies or results,it's about the feeling the club gives me.
//             <br /><br />
//             I love Arsenal because of the passion, the style of football, and the connection
//             between the team and its supporters. Through the highs and lows, Arsenal fans
//             always stand behind the club, and that's something I deeply admire.
//             <br /><br />
//             What inspires me most is the belief, resilience, and unity that Arsenal represents.
//             Every match brings excitement, hope, and unforgettable moments that remind me why
//             I became a supporter in the first place.
//             <br /><br />
//             This fan page was created as a way to share that passion with others.And to remind Y'ALL that LONDON is RED FOR THE GUNNERS ONLY!
//           </p>
//         </div>
//       </section>
//     </main>
//   );
// }

"use client";

import styles from "./about.module.css";

export default function AboutPage() {
  const images = [
    "/LEAGUE33.jpg",
    "/CHAMPS.webp",
    "/LEAGUE1.jpg",
    "/LEAGUE.jpg",
   
  ];

  return (
    <main className={styles.page}>
      {/* SECTION 1: The Slideshow Frame */}
      <section className={styles.slideshowContainer}>
        <div className={styles.sliderTrack}>
          {images.map((img, i) => (
            <div key={i} className={styles.slideFrame}>
              <img
                src={img}
                alt="Arsenal moment"
                className={styles.slideImg}
              />
            </div>
          ))}
        </div>
        <div className={styles.overlay} />
        <div className={styles.heroText}>
          <h1>About Arsenal</h1>
        </div>
      </section>

      {/* SECTION 2: The Fan Card Text Info */}
      <section className={styles.textSection}>
        <div className={styles.card}>
          <h2>Why Arsenal?</h2>
          <p>
            People often ask why Arsenal is my favorite football club. For me,
            it's more than trophies or results, it's about the feeling the club gives me.
            <br /><br />
            I love Arsenal because of the passion, the style of football, and the connection
            between the team and its supporters. Through the highs and lows, Arsenal fans
            always stand behind the club, and that's something I deeply admire.
            <br /><br />
            What inspires me most is the belief, resilience, and unity that Arsenal represents.
            Every match brings excitement, hope, and unforgettable moments that remind me why
            I became a supporter in the first place.
            <br /><br />
            This fan page was created as a way to share that passion with others. And to remind Y'ALL that LONDON is RED FOR THE GUNNERS ONLY!
          </p>
        </div>
      </section>
    </main>
  );
}
