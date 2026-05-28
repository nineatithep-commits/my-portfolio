// src/components/ProjectDetails.jsx
import React, { useEffect } from 'react'; // 🌟 1. อย่าลืมนำเข้า useEffect
import { FaArrowLeft, FaCode, FaCalendarAlt, FaUserTie, FaExternalLinkAlt, FaCheckCircle, FaExclamationTriangle, FaLightbulb, FaImage } from 'react-icons/fa';

function ProjectDetails({ project, onBack }) {

  // 🌟 2. เพิ่มโค้ดชุดนี้ เพื่อบังคับให้หน้าจอเลื่อนไปบนสุดเสมอเมื่อเปิดหน้านี้ขึ้นมา
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: '#0c0d0f', minHeight: '100vh', color: '#fff', paddingBottom: '5rem', fontFamily: 'Inter, sans-serif' }}>
      
      {/* 1. Hero Image & Back Button */}
      <div style={{ 
        position: 'relative', width: '100%', height: '450px', 
        backgroundColor: '#141518', borderBottom: '1px solid #2e3136',
        backgroundImage: project.coverImage ? `url(${project.coverImage})` : 'linear-gradient(135deg, #1c1d22 0%, #0c0d0f 100%)',
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(12, 13, 15, 0.75)' }}></div>
        
        <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto', height: '100%', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column' }}>
          
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', padding: '0.6rem 1.2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', alignSelf: 'flex-start', backdropFilter: 'blur(5px)', transition: 'all 0.3s' }} onMouseOver={(e) => { e.currentTarget.style.borderColor = '#ff6600'; e.currentTarget.style.color = '#ff6600'; e.currentTarget.style.backgroundColor = 'rgba(255,102,0,0.1)'; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}>
            <FaArrowLeft /> กลับหน้าหลัก
          </button>

          <div style={{ marginTop: 'auto', paddingBottom: '2rem', textAlign: 'left' }}>
            <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.2', color: '#ffffff', textShadow: '0 4px 12px rgba(0,0,0,0.8)' }}>
              {project.title}
            </h1>
            <p style={{ color: '#ff6600', fontSize: '1.4rem', fontWeight: '600', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
              {project.role}
            </p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* 2. Project Snapshot */}
        <div style={{ 
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', 
          backgroundColor: '#141518', padding: '2.5rem', borderRadius: '16px', border: '1px solid #2e3136', 
          marginBottom: '5rem', marginTop: '-4rem', position: 'relative', zIndex: 10,
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)' 
        }}>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: '#888', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><FaUserTie style={{ color: '#555' }}/> บทบาท (My Role)</div>
            <div style={{ color: '#fff', fontWeight: '600', fontSize: '1.1rem', lineHeight: '1.4' }}>{project.role}</div>
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: '#888', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><FaCalendarAlt style={{ color: '#555' }}/> ระยะเวลา (Timeline)</div>
            <div style={{ color: '#fff', fontWeight: '600', fontSize: '1.1rem' }}>{project.timeline || 'ไม่ระบุ'}</div>
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: '#888', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}><FaCode style={{ color: '#555' }}/> เครื่องมือที่ใช้ (Tech Stack)</div>
            <div style={{ color: '#ff6600', fontWeight: '600', fontSize: '1.1rem', lineHeight: '1.4' }}>{project.tech}</div>
          </div>
        </div>

        {/* 3. ภาพรวมโครงการ */}
        <div style={{ marginBottom: '5rem', textAlign: 'left' }}>
          <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '4px', height: '28px', backgroundColor: '#ff6600', borderRadius: '4px' }}></span> ภาพรวมโครงการ
          </h3>
          <p style={{ color: '#bbb', fontSize: '1.15rem', lineHeight: '1.9', whiteSpace: 'pre-line', maxWidth: '900px' }}>
            {project.description}
          </p>
        </div>

        {/* 4. กระบวนการทำงานและความท้าทาย */}
        {(project.problem || project.solution) && (
          <div style={{ marginBottom: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {project.problem && (
              <div style={{ backgroundColor: '#141518', padding: '2.5rem', borderRadius: '16px', border: '1px solid #2e3136', textAlign: 'left' }}>
                <h4 style={{ color: '#e11d48', fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FaExclamationTriangle/> ปัญหา / โจทย์ที่ได้รับ
                </h4>
                <p style={{ color: '#bbb', fontSize: '1.05rem', lineHeight: '1.8', whiteSpace: 'pre-line' }}>{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div style={{ backgroundColor: 'rgba(255, 102, 0, 0.05)', padding: '2.5rem', borderRadius: '16px', border: '1px solid rgba(255, 102, 0, 0.3)', textAlign: 'left' }}>
                <h4 style={{ color: '#ff6600', fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FaLightbulb/> วิธีการแก้ปัญหา
                </h4>
                <p style={{ color: '#fff', fontSize: '1.05rem', lineHeight: '1.8', whiteSpace: 'pre-line' }}>{project.solution}</p>
              </div>
            )}
          </div>
        )}

        {/* 5. รูปภาพประกอบ (Gallery) */}
        {(project.galleryImage1 || project.galleryImage2) && (
          <div style={{ marginBottom: '5rem' }}>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FaImage style={{ color: '#888' }}/> แกลลอรี่ / รูปภาพประกอบ
            </h3>
            {/* Grid รูปภาพ ถ้ามี 1 รูปจะเต็มจอ ถ้ามี 2 รูปจะแบ่งครึ่ง */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              
              {project.galleryImage1 && (
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #2e3136', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', backgroundColor: '#141518' }}>
                  <img src={project.galleryImage1} alt="Project Screenshot 1" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }} />
                </div>
              )}

              {project.galleryImage2 && (
                <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #2e3136', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', backgroundColor: '#141518' }}>
                  <img src={project.galleryImage2} alt="Project Screenshot 2" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }} />
                </div>
              )}
              
            </div>
          </div>
        )}

        {/* 6. ผลลัพธ์ที่ได้ */}
        {project.outcome && (
          <div style={{ marginBottom: '5rem', backgroundColor: '#101113', border: '1px solid #1f2125', padding: '3rem', borderRadius: '16px', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FaCheckCircle style={{ color: '#10A37F' }}/> ผลลัพธ์ที่ได้ (Outcomes)
            </h3>
            <p style={{ color: '#bbb', fontSize: '1.1rem', lineHeight: '1.9', whiteSpace: 'pre-line' }}>{project.outcome}</p>
          </div>
        )}

        {/* 7. ลิงก์ผลงานจริง */}
        {project.link && (
          <div style={{ textAlign: 'center', marginTop: '4rem', paddingBottom: '2rem' }}>
            <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#ff6600', color: '#fff', padding: '1.2rem 3rem', borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', transition: 'all 0.3s', boxShadow: '0 10px 25px -5px rgba(255,102,0,0.5)' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 15px 30px -5px rgba(255,102,0,0.6)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(255,102,0,0.5)'; }}>
              เข้าสู่ระบบ / ดูผลงานจริง <FaExternalLinkAlt />
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

export default ProjectDetails;