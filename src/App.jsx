// src/App.jsx
import { useState, useEffect } from 'react'
import './App.css'
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import ProjectDetails from './components/ProjectDetails';

import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase'; 

import { SiFirebase, SiOpenai, SiPython } from 'react-icons/si';
import { FaLinkedinIn, FaGithub, FaEnvelope, FaChartBar } from 'react-icons/fa';
import toast from 'react-hot-toast';

function App() {
  const [isAdmin, setIsAdmin] = useState(false); 
  const [showLoginModal, setShowLoginModal] = useState(false); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // State สำหรับเช็กว่าผู้ใช้กำลังคลิกดูรายละเอียดโปรเจกต์เต็มหน้าจออยู่หรือไม่
  const [activeProjectView, setActiveProjectView] = useState(null);
  const [activeSection, setActiveSection] = useState('home');


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setIsAdmin(true);
      else setIsAdmin(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setShowLoginModal(false); 
      setEmail(''); setPassword('');
      alert('เข้าสู่โหมด Admin สำเร็จ!');
    } catch (error) {
      alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // รายชื่อ id ของแต่ละหน้า
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      let currentSection = 'home';

      // เช็กว่าเลื่อนผ่านจุดเริ่มต้นของแต่ละหน้าหรือยัง (ลบระยะเผื่อ Header ไว้ 150px)
      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section && window.scrollY >= section.offsetTop - 150) {
          currentSection = sections[i];
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    alert('ออกจากระบบ Admin เรียบร้อย');
  };

  const [name] = useState('Atithep Srithanatham');
  const [role] = useState('IT & AI Student');
  const [description] = useState('Results-driven IT & AI student specializing in data analytics, web development, and applied AI solutions.');
  const [stats] = useState([
    { num: '3.50', label: 'GPA', isGPA: true },
    { num: '3', label: 'Key Projects' },
    { num: '5+', label: 'Tech Stacks' }
  ]);

  // 🌟 บรรทัดสำคัญ: หากตัวแปร activeProjectView มีข้อมูลโปรเจกต์อยู่ ให้สลับหน้าจอทั้งหมดมาเรนเดอร์หน้า ProjectDetails ทันที!
  if (activeProjectView) {
    return (
      <ProjectDetails 
        project={activeProjectView} 
        onBack={() => {
          setActiveProjectView(null); // คืนสู่หน้าเว็บหลัก
          
          // 🛠️ เพิ่มระบบล็อกตำแหน่ง: รอให้หน้าหลักเรนเดอร์เสร็จแป๊บนึง แล้ววาร์ปหน้าจอกลับมาที่ส่วนโปรเจกต์ทันที
          setTimeout(() => {
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
              projectsSection.scrollIntoView({ block: 'start' });
            }
          }, 0);
        }} 
      />
    );
  }

  return (
    <div className="page-container" style={{ position: 'relative' }}>
      
      {/* --- แถบแจ้งเตือนสถานะ Admin (ย้ายมาลอยอยู่ด้านล่างจอ) --- */}
      {isAdmin && (
        <div style={{ 
          position: 'fixed', bottom: 0, left: 0, width: '100%', zIndex: 10000, 
          backgroundColor: '#e11d48', color: '#fff', textAlign: 'center', 
          padding: '0.8rem', fontSize: '0.95rem', fontWeight: 'bold', 
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem',
          boxShadow: '0 -5px 20px rgba(0,0,0,0.5)'
        }}>
          <span>🛠️ คุณกำลังอยู่ในโหมดผู้ดูแลระบบ (แก้ไขข้อมูลได้)</span>
          <button 
            onClick={handleLogout} 
            style={{ 
              backgroundColor: '#fff', color: '#e11d48', border: 'none', 
              padding: '0.4rem 1.2rem', borderRadius: '6px', cursor: 'pointer', 
              fontSize: '0.85rem', fontWeight: 'bold', transition: 'transform 0.2s' 
            }} 
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} 
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            ออกจากระบบ (Logout)
          </button>
        </div>
      )}

      {/* --- หน้าต่าง Login (Modal) --- */}
      {showLoginModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ backgroundColor: '#141518', padding: '2rem', borderRadius: '16px', border: '1px solid #2e3136', width: '90%', maxWidth: '400px' }}>
            <h3 style={{ color: '#ff6600', marginBottom: '1.5rem', textAlign: 'center' }}>เข้าสู่ระบบ Admin</h3>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input type="email" placeholder="Email" required value={email} onChange={(e)=>setEmail(e.target.value)} style={{ padding: '0.8rem', borderRadius: '8px', backgroundColor: '#0c0d0f', border: '1px solid #2e3136', color: '#fff', outline: 'none' }} />
              <input type="password" placeholder="Password" required value={password} onChange={(e)=>setPassword(e.target.value)} style={{ padding: '0.8rem', borderRadius: '8px', backgroundColor: '#0c0d0f', border: '1px solid #2e3136', color: '#fff', outline: 'none' }} />
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setShowLoginModal(false)} style={{ flex: 1, padding: '0.8rem', backgroundColor: 'transparent', color: '#bbb', border: '1px solid #555', borderRadius: '8px', cursor: 'pointer' }}>ยกเลิก</button>
                <button type="submit" style={{ flex: 1, padding: '0.8rem', backgroundColor: '#ff6600', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>ล็อกอิน</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- HEADER (จัดให้อยู่กึ่งกลางและกว้างไม่เกิน 1100px) --- */}
      <header className="header" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        <div style={{ maxWidth: '1100px', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2rem' }}>
          <div className="logo"><span className="logo-accent">AT</span>ITHEP</div>
          <nav className="nav" style={{ display: 'flex', gap: '2rem' }}>
  {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => {
    const sectionId = item.toLowerCase();
    const isActive = activeSection === sectionId; // เช็กว่าเมนูนี้ตรงกับหน้าที่กำลังเลื่อนอยู่ไหม

    return (
      <a
        key={item}
        href={`#${sectionId}`}
        style={{
          textDecoration: 'none',
          color: isActive ? '#ff6600' : '#bbb', // 🌟 ถ้าตรงกันให้เป็นสีส้ม ถ้าไม่ตรงให้เป็นสีเทา
          fontWeight: isActive ? '700' : '500', // 🌟 ถ้าตรงกันให้ตัวหนาขึ้น
          transition: 'color 0.3s',
          fontSize: '1rem'
        }}
        onMouseOver={(e) => e.currentTarget.style.color = '#ff6600'}
        onMouseOut={(e) => e.currentTarget.style.color = isActive ? '#ff6600' : '#bbb'}
      >
        {item}
      </a>
    );
  })}
</nav>
        </div>
      </header>

      {/* --- HERO SECTION (จัดให้อยู่กึ่งกลางและกว้างไม่เกิน 1100px) --- */}
      <main className="hero" id="home" style={{ maxWidth: '1100px', margin: '0 auto', padding: '120px 2rem 6rem' }}>
        <div className="hero-left">
          <p className="hero-greeting">Hi I am</p>
          <h1 className="hero-name">{name}</h1>
          <h2 className="hero-role">{role}</h2>
          <p className="hero-desc">{description}</p>
          <div className="tech-stack-icons">
            <div className="tech-icon-circle si-powerbi"><FaChartBar /></div>
            <div className="tech-icon-circle si-firebase"><SiFirebase /></div>
            <div className="tech-icon-circle si-openai"><SiOpenai /></div>
            <div className="tech-icon-circle si-python"><SiPython /></div>
          </div>
          <div className="hero-btns">
            <a href="#projects" className="hire-me-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
    View Projects
  </a>
            <a 
  href="/Atithep_Resume.pdf" 
  download="Atithep_Resume.pdf"
  onClick={() => toast.success('กำลังดาวน์โหลด Resume ของผมครับ')} 
  className="download-cv-btn"
  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
>
  Download Resume
</a>
          </div>
          <div className="stats-container">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className={`stat-number ${stat.isGPA ? 'gpa-highlight' : ''}`}>{stat.num}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        {/* ลบแท็ก <img ... /> ออก แล้วใส่ก้อนนี้แทน */}
<div style={{ 
  backgroundColor: '#141518', 
  borderRadius: '12px', 
  border: '1px solid #2e3136', 
  overflow: 'hidden', 
  boxShadow: '0 20px 40px rgba(0,0,0,0.5)', 
  width: '100%', 
  maxWidth: '450px', // ปรับกว้างขึ้นนิดนึง
  marginLeft: 'auto', // 🌟 ดันกล่องไปทางขวา (ถ้าขวาเกินไป เปลี่ยนเป็น margin: '0 0 0 40px' ก็ได้ครับ)
  transform: 'rotate(-2deg)', // 🌟 เพิ่มลูกเล่นเอียงกล่องนิดๆ ให้ดูมีมิติ (ถ้าไม่ชอบลบบรรทัดนี้ทิ้งได้เลยครับ)
  transition: 'transform 0.3s' 
}}
onMouseOver={(e) => e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)'} // เอฟเฟกต์ตอนชี้เมาส์
onMouseOut={(e) => e.currentTarget.style.transform = 'rotate(-2deg) scale(1)'}
>
  {/* แถบเมนูด้านบน */}
  <div style={{ backgroundColor: '#1f2125', padding: '10px 15px', display: 'flex', gap: '8px', borderBottom: '1px solid #2e3136' }}>
    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }}></div>
    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }}></div>
    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }}></div>
  </div>
  
  {/* พื้นที่เขียนโค้ด */}
  <div style={{ padding: '25px', color: '#bbb', fontFamily: 'monospace', fontSize: '0.95rem', lineHeight: '1.8', textAlign: 'left' }}>
    <span style={{ color: '#ff7b72' }}>const</span> <span style={{ color: '#79c0ff' }}>developer</span> <span style={{ color: '#ff7b72' }}>=</span> {'{'}<br/>
    &nbsp;&nbsp;name: <span style={{ color: '#a5d6ff' }}>"Atithep Srithanatham"</span>,<br/>
    &nbsp;&nbsp;role: <span style={{ color: '#a5d6ff' }}>"IT & AI Student"</span>,<br/>
    &nbsp;&nbsp;skills: [<span style={{ color: '#a5d6ff' }}>"Data Analytics"</span>, <span style={{ color: '#a5d6ff' }}>"Web Dev"</span>, <span style={{ color: '#a5d6ff' }}>"AI"</span>],<br/>
    &nbsp;&nbsp;hardWorker: <span style={{ color: '#79c0ff' }}>true</span>,<br/>
    &nbsp;&nbsp;hireMe: <span style={{ color: '#ff7b72' }}>function</span>() {'{'}<br/>
    &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#ff7b72' }}>return</span> <span style={{ color: '#a5d6ff' }}>"Ready for new challenges!"</span>;<br/>
    &nbsp;&nbsp;{'}'}<br/>
    {'}'};
  </div>
</div>
      </main>

      <About />
      <Skills />
      
      {/* 🌟 ส่งสถานะและฟังก์ชันไปให้ Component ย่อย */}
      <Projects isAdmin={isAdmin} onProjectClick={setActiveProjectView} />
      
      <Contact />

      {/* --- FOOTER & ประตูลับ --- */}
      <footer className="responsive-footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="mailto:nine.atithep@gmail.com"><FaEnvelope /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaGithub /></a>
        </div>
        
        {!isAdmin && (
          <button 
            onClick={() => setShowLoginModal(true)}
            style={{ position: 'absolute', right: '20px', background: 'transparent', border: 'none', color: '#1f2125', cursor: 'pointer', fontSize: '0.85rem' }}
            title="Admin Access"
          >
            🔒
          </button>
        )}
      </footer>
    </div>
  )
}

export default App