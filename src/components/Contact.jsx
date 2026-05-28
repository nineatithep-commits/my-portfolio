import React, { useState } from 'react';
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaGithub, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { SiLine } from 'react-icons/si';
import toast from 'react-hot-toast';

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // ดึงข้อมูลจากช่องกรอกฟอร์ม
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // ลิงก์ Discord Webhook
    // ใน Contact.jsx
const webhookUrl = import.meta.env.VITE_DISCORD_WEBHOOK_URL;

    // จัดรูปแบบหน้าตาข้อความ
    const discordPayload = {
      content: "🚨 **มีคนติดต่อมาจากเว็บ Portfolio ของคุณ!** 🚨",
      embeds: [
        {
          title: "💌 New Contact Message",
          color: 16737792,
          fields: [
            { name: "👤 Name", value: data.name || "ไม่ระบุ", inline: true },
            { name: "📧 Email", value: data.email || "ไม่ระบุ", inline: true },
            { name: "📱 Phone", value: data.phone || "ไม่ระบุ", inline: true },
            { name: "🎯 Service", value: data.service || "ไม่ระบุ", inline: true },
            { name: "⏳ Timeline", value: data.timeline || "ไม่ระบุ", inline: true },
            { name: "📝 Message", value: data.message || "ไม่มีข้อความ" }
          ],
          timestamp: new Date().toISOString()
        }
      ]
    };

    try {
      // ทำการส่งข้อมูล (ตรงนี้คือการใช้งาน fetch จริงๆ)
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(discordPayload)
      });

      // ตรวจสอบผลลัพธ์หลังจากส่งข้อมูลไปแล้ว
      if (response.ok) {
        toast.success('ส่งข้อความสำเร็จแล้วครับ!', { style: { background: '#141518', color: '#fff' } });
        e.target.reset();
      } else {
        toast.error('เกิดข้อผิดพลาด กรุณาลองใหม่');
      }
    } catch (error) {
      console.error("Discord Webhook Error:", error);
      toast.error('ไม่สามารถส่งข้อความได้ในขณะนี้');
    } finally {
      setIsSubmitting(false);
    }
  };

  // สไตล์สำหรับ Input
  const inputStyle = {
    width: '100%',
    backgroundColor: '#141518',
    border: '1px solid #2e3136',
    borderRadius: '8px',
    padding: '1rem',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <section id="contact" style={{ paddingTop: '6rem', backgroundColor: '#0c0d0f' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#fff', marginBottom: '0.8rem', letterSpacing: '1px' }}>
            Contact <span style={{ color: '#ff6600' }}>Me</span>
          </h2>
          <div style={{ width: '60px', height: '4px', backgroundColor: '#ff6600', margin: '0 auto 1.5rem', borderRadius: '2px' }}></div>
          <p style={{ color: '#bbb', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Cultivating Connections: Reach Out And Connect With Me
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '6rem' }}>
          {/* เพิ่ม name="..." ให้ครบทุกช่องเพื่อให้ระบบดึงข้อมูลไปได้ */}
          <input type="text" name="name" placeholder="Name" style={inputStyle} required />
          <input type="email" name="email" placeholder="Email" style={inputStyle} required />
          <input type="tel" name="phone" placeholder="Phone Number" style={inputStyle} />
          
          <select name="service" style={{ ...inputStyle, appearance: 'none', color: '#bbb' }} defaultValue="">
            <option value="" disabled>Service Of Interest</option>
            <option value="data">Data Analytics (Power BI)</option>
            <option value="web">Web Development</option>
            <option value="ai">AI Solutions & Strategy</option>
            <option value="db">Database Management</option>
          </select>
          
          <input type="text" name="timeline" placeholder="Timeline (e.g. 1 Month)" style={inputStyle} />
          
          <div style={{ gridColumn: '1 / -1' }}>
            <textarea name="message" placeholder="Project Details..." rows="5" style={{ ...inputStyle, resize: 'vertical' }} required ></textarea>
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{ 
                backgroundColor: isSubmitting ? '#555' : '#ff6600', 
                color: '#fff', border: 'none', padding: '1rem 3rem', borderRadius: '8px', 
                fontSize: '1.05rem', fontWeight: '600', 
                cursor: isSubmitting ? 'not-allowed' : 'pointer', transition: 'all 0.3s', 
                boxShadow: isSubmitting ? 'none' : '0 4px 15px rgba(255, 102, 0, 0.3)' 
              }} 
              onMouseOver={(e) => { if(!isSubmitting) e.currentTarget.style.transform = 'translateY(-3px)' }} 
              onMouseOut={(e) => { if(!isSubmitting) e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>

      <footer style={{ borderTop: '1px solid #1f2125', padding: '4rem 2rem 2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#fff', marginBottom: '2rem', letterSpacing: '1px' }}>
          <span style={{ color: '#ff6600' }}>AT</span>ITHEP
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} style={{ color: '#bbb', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = '#ff6600'} onMouseOut={(e) => e.currentTarget.style.color = '#bbb'}>
              {item}
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem', marginBottom: '2.5rem' }}>
          <a href="https://www.instagram.com/atithepppppp/" target="_blank" rel="noreferrer" className="social-circle"><FaInstagram /></a>
          <a href="https://www.facebook.com/atithep.sritanatham.14/" target="_blank" rel="noreferrer" className="social-circle"><FaFacebookF /></a>
          {/* เปลี่ยนเป็น LINE แทน (ถ้ามี) หรือลบออกเลยก็ได้ครับ */}
        <a href="https://line.me/ti/p/LOLewrFcIe" target="_blank" rel="noreferrer" className="social-circle"><SiLine /></a>
          <a href="#" className="social-circle"><FaGithub /></a>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginBottom: '3rem', color: '#bbb', flexWrap: 'wrap', fontSize: '0.95rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FaEnvelope style={{ color: '#ff6600' }} /> <span>nine.atithep@gmail.com</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FaPhoneAlt style={{ color: '#ff6600' }} /> <span>099 256 8899</span>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1f2125', maxWidth: '600px', margin: '0 auto', paddingTop: '1.5rem', color: '#666', fontSize: '0.85rem' }}>
          Designed & Developed by Atithep Srithanatham
        </div>
      </footer>
    </section>
  );
}

export default Contact;