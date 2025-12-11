import React from 'react';
import '../styles/popularProject.css';
import project1 from '../assets/images/Electrical_Help.png';
import project2 from '../assets/images/Furniture_Assembly.png';
import project3 from '../assets/images/Furniture_Removal.png';
import project4 from '../assets/images/Help_Moving.png';
import project5 from '../assets/images/Home_Apartment_Cleaning.png';
import project6 from '../assets/images/Mount_TV.png';
import project7 from '../assets/images/hand-picture.png';
import project8 from '../assets/images/plumbing-fix.png';


const projects = [
  { title: 'Electrical Repair', description: 'Fix wiring, sockets, and lighting', image: project1 },
  { title: 'Furniture Assembly', description: 'Assemble desks, beds, and cabinets', image: project2 },
  { title: 'Moving Services', description: 'Help move your furniture safely', image: project3 },
  { title: 'Item Moving', description: 'Help Move your Items safely', image: project4 },
  { title: 'Home Cleaning', description: 'General Home and Office cleaning', image: project5 },
  { title: 'TV Mount', description: 'Install any kind of TV', image: project6 },
  { title: 'Frame and Picture Mount', description: 'Help you hang your frames and pictures', image: project7 },
  { title: 'Plumbing', description: 'Leak repairs and installations', image: project8 },

];

const PopularProjects: React.FC = () => (
  <section className="popular-projects">
    <h2>Popular Projects</h2>
    <div className="projects-grid">
      {projects.map((project, index) => (
        <div className="project-card" key={index}>
          <img src={project.image} alt={project.title} />
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default PopularProjects;
