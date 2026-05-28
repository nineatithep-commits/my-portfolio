import React from 'react';
import { FaChartPie, FaRobot, FaLaptopCode, FaServer, FaLightbulb, FaPython } from 'react-icons/fa';

function Skills() {
  const mySkills = [
    { id: 1, title: 'Data & Analytics', icon: <FaChartPie />, description: 'Proficient in translating complex datasets into actionable strategic insights using Power BI, DAX, and SQL.' },
    { id: 2, title: 'AI & Business Strategy', icon: <FaRobot />, description: 'Applied AI solutions, Prompt Engineering, and bridging advanced AI capabilities with viable commercial market demands.' },
    { id: 3, title: 'Web Development', icon: <FaLaptopCode />, description: 'Developing fully responsive websites and managing Content Management Systems (CMS) like WordPress.' },
    { id: 4, title: 'Database Management', icon: <FaServer />, description: 'Architecting scalable databases and engineering logic functions using Firebase and advanced Google Sheets.' },
    { id: 5, title: 'Business Analysis', icon: <FaLightbulb />, description: 'Formulating comprehensive Value Proposition Canvas and orchestrating innovative business strategies.' },
    { id: 6, title: 'Programming & Tech', icon: <FaPython />, description: 'Strong foundational skills in Python, HTML/CSS, IT systems management, and GPU optimization.' }
  ];

  return (
    <section id="skills" style={{ padding: '6rem 2rem', backgroundColor: '#0c0d0f' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* --- ส่วนหัวข้อ (Standardized Theme) --- */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#fff', marginBottom: '0.8rem', letterSpacing: '1px' }}>
            My <span style={{ color: '#ff6600' }}>Skills</span>
          </h2>
          <div style={{ width: '60px', height: '4px', backgroundColor: '#ff6600', margin: '0 auto 1.5rem', borderRadius: '2px' }}></div>
          <p style={{ color: '#bbb', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Core competencies and technical expertise driving results in data, development, and AI solutions.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {mySkills.map((skill) => (
            <div key={skill.id} 
              style={{ backgroundColor: '#141518', borderRadius: '16px', padding: '3rem 2.5rem', textAlign: 'center', border: '1px solid #2e3136', transition: 'all 0.3s ease' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = '#ff6600'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#2e3136'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ fontSize: '3.5rem', color: '#ff6600', marginBottom: '1.5rem' }}>
                {skill.icon}
              </div>
              
              {/* เปลี่ยนสี Title เป็นสีขาว เพื่อให้ดูคลีนขึ้น */}
              <h3 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem' }}>
                {skill.title}
              </h3>
              
              <p style={{ color: '#bbb', fontSize: '0.95rem', lineHeight: '1.7' }}>
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;