import React from 'react';
import { SiPython, SiFirebase, SiOpenai, SiJavascript } from 'react-icons/si';
import { FaChartBar } from 'react-icons/fa';
import toast from 'react-hot-toast';

function About() {
  const softwareSkills = [
    { name: 'Power BI', icon: <FaChartBar />, percent: 95, color: '#F2C811' },
    { name: 'Python', icon: <SiPython />, percent: 85, color: '#3776AB' },
    { name: 'Firebase', icon: <SiFirebase />, percent: 80, color: '#FFCA28' },
    { name: 'AI Tools', icon: <SiOpenai />, percent: 90, color: '#10A37F' },
    { name: 'JavaScript', icon: <SiJavascript />, percent: 70, color: '#F7DF1E' },
  ];

  return (
    <section id="about" style={{ padding: '6rem 2rem', backgroundColor: '#0c0d0f' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* --- ส่วนหัวข้อ --- */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#fff', marginBottom: '0.8rem', letterSpacing: '1px' }}>
            About <span style={{ color: '#ff6600' }}>Me</span>
          </h2>
          <div style={{ width: '60px', height: '4px', backgroundColor: '#ff6600', margin: '0 auto 1.5rem', borderRadius: '2px' }}></div>
          <p style={{ color: '#bbb', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            IT & AI Student Specializing in Data Analytics & Applied Solutions
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center', marginBottom: '6rem' }}>
          <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '400px', height: '500px', borderRadius: '20px', overflow: 'hidden', border: '1px solid #2e3136', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
              {/* เปลี่ยนชื่อไฟล์ตรง src ให้เป็น /mypic.png */}
<img src="/mypic.png" alt="Atithep Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          <div style={{ flex: '1.5', minWidth: '300px' }}>
            {/* 🌟 ปรับขนาดฟอนต์, ช่องไฟ และการจัดชิดซ้ายตรงนี้ครับ */}
            <p style={{ 
              color: '#bbb', 
              fontSize: '0.95rem', // ลดขนาดลง
              lineHeight: '1.8', 
              marginBottom: '2.5rem', 
              textAlign: 'left', // เปลี่ยนเป็นชิดซ้ายให้อ่านง่าย
              fontWeight: '400',
              letterSpacing: '0.3px' // เพิ่มระยะห่างตัวอักษร
            }}>
              I am a results-driven Information Technology and AI student with a strong passion for data analytics, 
              web development, and applied AI solutions. My academic journey at <strong style={{ color: '#fff' }}>Dhurakij Pundit University</strong> has 
              equipped me with the technical expertise to adapt and solve complex challenges in the digital landscape.
              <br/><br/>
              With a <strong style={{ color: '#ff6600' }}>GPA of 3.50</strong>, I have successfully orchestrated innovative projects, from architecting 
              scalable database infrastructures with Firebase to formulating AI-driven business strategies. 
              My goal is to bridge the gap between advanced technology and commercial market demands, 
              delivering impactful solutions that drive business growth.
            </p>

            {/* เปลี่ยนเป็นปุ่มลิงก์ เลื่อนลงไปหน้า Contact ด้านล่างสุด */}
{/* ปรับเป็นแท็ก <a> เพื่อให้กดดาวน์โหลดไฟล์ได้จริง */}
            <a 
              href="/Atithep_Resume.pdf" 
              download="Atithep_Resume.pdf"
              onClick={() => toast.success('กำลังดาวน์โหลด Resume ของผมครับ')}
              style={{
                backgroundColor: '#ff6600',
                color: '#fff',
                textDecoration: 'none', // ลบเส้นใต้ลิงก์
                padding: '1rem 2.5rem',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex', // เปลี่ยนเป็น inline-flex เพื่อให้จัดตำแหน่งไอคอนกับข้อความง่ายขึ้น
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 4px 15px rgba(255, 102, 0, 0.3)',
                transition: 'transform 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
          {softwareSkills.map((skill, index) => (
            <div key={index} style={{ textAlign: 'center' }}>
              <div style={{ width: '110px', height: '110px', borderRadius: '50%', margin: '0 auto 1.2rem', display: 'flex', justifyContent: 'center', alignItems: 'center', background: `conic-gradient(#ff6600 ${skill.percent}%, #1a1b1e 0%)`, position: 'relative' }}>
                <div style={{ width: '95px', height: '95px', backgroundColor: '#0c0d0f', borderRadius: '50%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.6rem', color: skill.color, marginBottom: '5px' }}>{skill.icon}</span>
                  <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: '700' }}>{skill.percent}%</span>
                </div>
              </div>
              <h4 style={{ color: '#eee', fontSize: '0.95rem', fontWeight: '500' }}>{skill.name}</h4>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;