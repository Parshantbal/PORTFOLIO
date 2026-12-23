import "./About.css";
import myimage from "../assets/my image.png";

const cards = [
  {
    heading: "Education",
    items: [
      {
        title: "B.Tech in Computer Science & Engineering",
        sub: "Khalsa College of Engineering and Technology, Amritsar",
        meta: "2023 – 2027",
      },
      {
        title: "12th (Non-Medical)",
        sub: "Bhabha High School",
        meta: "2021 – 2023",
      },
    ],
  },
  {
    heading: "Achievements",
    bullets: true,
    items: [
      { title: "Secured 8.70+ CGPA in 6th Semester" },
      { title: "Participating in SIH 2024" },
      { title: "Hosted DSA Learning Session" },
    ],
  },
  {
    heading: "Experience",
    items: [
      {
        title: "Software Development Intern",
        sub: "Zidio Development",
        meta: "3 months",
      },
      {
        title: "Independent Full-Stack Development",
        sub: "Personal Projects",
        points: [
          "Developed full-stack web applications.",
          "Implemented REST APIs and authentication.",
          "Worked with databases and third-party integrations.",
        ],
      },
    ],
  },
];

export default function About() {
  return (
    <section className="about">
      <div className="about-label">
        <span className="aboutbox"></span>
        <p>ABOUT</p>

      </div>

      <div className="about-header">
        <img src={myimage} alt="Parshant Bal" className="about-photo" />
        <h1 className="about-name">Parshant Bal</h1>
      </div>

      <div className="about-cards">
        {cards.map((card, i) => (
          <div className={`about-card card-${i + 1}`} key={card.heading}>
            <h3 className="card-heading">{card.heading}</h3>

            <ul
              className={`card-list ${card.bullets ? "card-list--bullets" : ""}`}
            >
              {card.items.map((item, j) => (
                <li key={j}>
                  <h4 className="item-title">{item.title}</h4>
                  {item.sub && <p className="item-sub">{item.sub}</p>}
                  {item.meta && <span className="item-meta">{item.meta}</span>}
                  {item.desc && <p className="item-desc">{item.desc}</p>}

                  {/* ye part missing tha */}
                  {item.points && (
                    <ul className="item-points">
                      {item.points.map((point, k) => (
                        <li key={k}>{point}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}