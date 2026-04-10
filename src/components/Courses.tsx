import React, { useState } from "react";
import "./Courses.css";

const Courses: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const courses = [
    {
      id: 0,
      stat: "23",
      title: "All Courses",
      desc: "courses you’re powering through right now.",
      bg: "#C33241",
      color: "#FFF",
    },
    {
      id: 1,
      stat: "05",
      title: "Upcoming Courses",
      desc: "exciting new courses waiting to boost your skills.",
      bg: "#F9EBEC",
      color: "#C33241",
    },
    {
      id: 2,
      stat: "10",
      title: "Ongoing Courses",
      desc: "currently happening—don’t miss out on the action!",
      bg: "#F9EBEC",
      color: "#C33241",
    },
  ];
  return (
    <section className="courses">
      <div className="courses__header">
        <p className="courses__kicker">
          Explore our classes and master trending skills!
        </p>
        <h2 className="courses__title">
          Dive Into <span className="text--green">What’s Hot Right Now!</span> 🔥
        </h2>
      </div>

      <div className="courses__grid">
        {courses.map((course, index) => {
          const isActive = activeIndex === index;
          return (
            <article
  key={course.id}
  className={`course-card ${isActive ? "active" : "collapsed"}`}
  style={{
    backgroundColor: isActive ? "#C33241" : "#F9EBEC",  
    color: isActive ? "#FFF" : "#C33241",                
  }}
  onClick={() => setActiveIndex(index)}
>
              <div className="card__expanded">

                 <div className="view" >
              <span className="view-link">View all Courses </span>
              <span className="view-arrow"> → </span>
            </div>
                <div className="card__top">
                  <div className="tech-icons">
                    <img
                      src="\assets\images\react-logo.png"
                      alt="React"
                      className="icon-item icon-react"
                    />
                    <img
                      src="\assets\images\social-logo.png"
                      alt="Social"
                      className="icon-item icon-social"
                    />
                    <img
                      src="\assets\images\vue-logo.png"
                      alt="Vue"
                      className="icon-item icon-vue"
                    />
                    <img
                      src="\assets\images\design-logo.png"
                      alt="Design"
                      className="icon-item icon-design"
                    />
                  </div>
                </div>

                <div className="card__bottom">
                  <div className="stat-group">
                    <span className="stat-main">{course.stat}</span>
                    <span className="stat-plus">+</span>
                  </div>
                  <div className="text-group">
                    <h3>{course.title}</h3>
                    <p>{course.desc}</p>
                  </div>
                </div>
              </div>

              <div className="card__collapsed">
                <div className="vertical-wrapper">
                  <h3 className="v-title">{course.title}</h3>
                  <p className="v-desc">{course.desc}</p>
                </div>

                <div className="v-stat">
                  {course.stat}
                  <span className="v-plus">+</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Courses;