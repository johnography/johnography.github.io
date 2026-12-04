import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHtml5,
  faCss3Alt,
  faJsSquare,
  faReact,
  faNodeJs,
  faNpm,
  faSwift,
  faApple,
  faAndroid,
  faGitAlt,
  faGithub,
  faDocker,
  faAws,
  faPython,
  faRaspberryPi,
  faUbuntu,
  faWindows,
} from '@fortawesome/free-brands-svg-icons';
import './Technology.css';

// Kotlin mark (not in this Font Awesome version), drawn inline.
function KotlinIcon() {
  return (
    <svg className="tech-svg" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="kotlin-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#e44857" />
          <stop offset="0.47" stopColor="#c711e1" />
          <stop offset="1" stopColor="#7f52ff" />
        </linearGradient>
      </defs>
      <path d="M24 24H0V0h24L12 12z" fill="url(#kotlin-grad)" />
    </svg>
  );
}

const groups = [
  {
    title: 'Mobile',
    items: [
      { name: 'Swift', icon: faSwift, color: '#f05138' },
      { name: 'iOS', icon: faApple, color: '#ecf0f1' },
      { name: 'Kotlin', custom: <KotlinIcon /> },
      { name: 'Jetpack Compose', icon: faAndroid, color: '#3ddc84' },
      { name: 'React Native', icon: faReact, color: '#61dafb' },
    ],
  },
  {
    title: 'Web',
    items: [
      { name: 'React', icon: faReact, color: '#61dafb' },
      { name: 'JavaScript', icon: faJsSquare, color: '#f1c40f' },
      { name: 'HTML5', icon: faHtml5, color: '#e74c3c' },
      { name: 'CSS3', icon: faCss3Alt, color: '#2980b9' },
      { name: 'Node.js', icon: faNodeJs, color: '#27ae60' },
      { name: 'npm', icon: faNpm, color: '#c0392b' },
    ],
  },
  {
    title: 'Tools & Platforms',
    items: [
      { name: 'Git', icon: faGitAlt, color: '#e74c3c' },
      { name: 'GitHub', icon: faGithub, color: '#ecf0f1' },
      { name: 'Docker', icon: faDocker, color: '#2980b9' },
      { name: 'AWS', icon: faAws, color: '#e67e22' },
      { name: 'Python', icon: faPython, color: '#27ae60' },
      { name: 'Raspberry Pi', icon: faRaspberryPi, color: '#c0392b' },
      { name: 'Ubuntu', icon: faUbuntu, color: '#e95420' },
      { name: 'Windows', icon: faWindows, color: '#3498db' },
    ],
  },
];

export default function Technology() {
  return (
    <>
      <h2>Some Technologies I Use</h2>
      <div className="tech neushadow">
        {groups.map((group) => (
          <section className="tech-group" key={group.title}>
            <h4 className="tech-group__title">{group.title}</h4>
            <ul className="tech-group__list">
              {group.items.map((item) => (
                <li className="tech-tile" key={item.name} style={{ '--tile-color': item.color || '#7f52ff' }}>
                  <span className="tech-tile__icon">
                    {item.custom || <FontAwesomeIcon icon={item.icon} style={{ color: item.color }} />}
                  </span>
                  <span className="tech-tile__name">{item.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
