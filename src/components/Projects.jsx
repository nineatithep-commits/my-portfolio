import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase'; 

function Projects({ isAdmin, onProjectClick }) {
  const [projectsList, setProjectsList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '', role: '', tech: '', timeline: '', description: '', problem: '', solution: '', outcome: '', link: '', coverImage: '', galleryImage1: '', galleryImage2: ''
  });

  const fetchProjects = async () => {
    try {
      const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProjectsList(data);
    } catch (error) { console.error("Error: ", error); }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const startEdit = (e, project) => {
    e.stopPropagation(); setEditingId(project.id);
    setFormData({ ...project });
  };

  const cancelEdit = (e) => {
    e.stopPropagation(); setEditingId(null);
    setFormData({ title: '', role: '', tech: '', timeline: '', description: '', problem: '', solution: '', outcome: '', link: '', coverImage: '', galleryImage1: '', galleryImage2: '' });
  };

  const handleSubmit = async (e, id = null) => {
    e.preventDefault(); if(id) e.stopPropagation();
    try {
      if (id) { await updateDoc(doc(db, "projects", id), formData); alert('อัปเดตข้อมูลสำเร็จ!'); setEditingId(null); } 
      else { await addDoc(collection(db, 'projects'), { ...formData, createdAt: new Date() }); alert('เพิ่มโปรเจกต์สำเร็จ!'); }
      setFormData({ title: '', role: '', tech: '', timeline: '', description: '', problem: '', solution: '', outcome: '', link: '', coverImage: '', galleryImage1: '', galleryImage2: '' });
      fetchProjects(); 
    } catch (error) { alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล'); }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation(); 
    if(window.confirm('ลบโปรเจกต์นี้?')) { await deleteDoc(doc(db, "projects", id)); fetchProjects(); }
  };

  const ProjectForm = ({ isEdit, projectId }) => {
    const inputStyle = { padding: '0.9rem', borderRadius: '8px', backgroundColor: '#0c0d0f', border: '1px solid #2e3136', color: '#fff', fontSize: '0.95rem', outline: 'none' };
    const btnStylePrimary = { flex: 1, padding: '0.9rem', backgroundColor: '#ff6600', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' };
    const btnStyleSecondary = { flex: 1, padding: '0.9rem', backgroundColor: 'transparent', color: '#bbb', border: '1px solid #555', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' };
    return (
      <form onSubmit={(e) => handleSubmit(e, projectId)} onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          <input name="title" value={formData.title || ''} onChange={handleInputChange} required placeholder="ชื่อโปรเจกต์ *" style={inputStyle} />
          <input name="role" value={formData.role || ''} onChange={handleInputChange} required placeholder="บทบาท (Role) *" style={inputStyle} />
          <input name="tech" value={formData.tech || ''} onChange={handleInputChange} required placeholder="Tech Stack *" style={inputStyle} />
          <input name="timeline" value={formData.timeline || ''} onChange={handleInputChange} placeholder="ระยะเวลา (เช่น Nov 2025)" style={inputStyle} />
          <input name="coverImage" value={formData.coverImage || ''} onChange={handleInputChange} placeholder="URL รูปภาพหน้าปก" style={{...inputStyle, gridColumn: '1 / -1'}} />
        </div>
        <textarea name="description" value={formData.description || ''} onChange={handleInputChange} rows="3" required placeholder="ภาพรวมโครงการ (Overview) *" style={{...inputStyle, resize: 'vertical'}} />
        <textarea name="problem" value={formData.problem || ''} onChange={handleInputChange} rows="2" placeholder="ปัญหา/โจทย์ที่ได้รับ (Problem)" style={{...inputStyle, resize: 'vertical'}} />
        <textarea name="solution" value={formData.solution || ''} onChange={handleInputChange} rows="3" placeholder="วิธีการแก้ปัญหา (Solution)" style={{...inputStyle, resize: 'vertical'}} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          <input name="galleryImage1" value={formData.galleryImage1 || ''} onChange={handleInputChange} placeholder="URL รูปประกอบ 1 (ไม่บังคับ)" style={inputStyle} />
          <input name="galleryImage2" value={formData.galleryImage2 || ''} onChange={handleInputChange} placeholder="URL รูปประกอบ 2 (ไม่บังคับ)" style={inputStyle} />
        </div>
        <textarea name="outcome" value={formData.outcome || ''} onChange={handleInputChange} rows="2" placeholder="ผลลัพธ์ที่ได้ (Outcome)" style={{...inputStyle, resize: 'vertical'}} />
        <input name="link" value={formData.link || ''} onChange={handleInputChange} placeholder="ลิงก์ผลงานจริง (URL)" style={inputStyle} />
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          {isEdit && <button type="button" onClick={cancelEdit} style={btnStyleSecondary}>ยกเลิก</button>}
          <button type="submit" style={btnStylePrimary}>{isEdit ? 'บันทึกการแก้ไข' : 'สร้างโปรเจกต์'}</button>
        </div>
      </form>
    );
  };

  return (
    <section id="projects" style={{ padding: '6rem 2rem', backgroundColor: 'transparent' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* --- ส่วนหัวข้อ (Standardized Theme) --- */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#fff', marginBottom: '0.8rem', letterSpacing: '1px' }}>
            My <span style={{ color: '#ff6600' }}>Projects</span>
          </h2>
          <div style={{ width: '60px', height: '4px', backgroundColor: '#ff6600', margin: '0 auto 1.5rem', borderRadius: '2px' }}></div>
          <p style={{ color: '#bbb', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            A selection of my recent works highlighting my expertise in development and data.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'stretch' }}>
          {projectsList.length > 0 ? projectsList.map((project) => {
            if (editingId === project.id) {
              return (
                <div key={project.id} style={{ backgroundColor: '#1c1d22', border: '1px solid #ff6600', borderRadius: '16px', padding: '2.5rem 2rem', gridColumn: '1 / -1', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                  <h3 style={{ color: '#ff6600', marginBottom: '1.5rem', fontSize: '1.3rem' }}>🛠️ กำลังแก้ไข: {project.title}</h3>
                  <ProjectForm isEdit={true} projectId={project.id} />
                </div>
              );
            }

            return (
              <div key={project.id} onClick={() => onProjectClick(project)} style={{ position: 'relative', backgroundColor: '#141518', border: '1px solid #2e3136', borderRadius: '16px', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = '#ff6600'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)' }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#2e3136'; e.currentTarget.style.boxShadow = 'none' }}>
                {isAdmin && (
                  <div style={{ position: 'absolute', top: '15px', right: '15px', display: 'flex', gap: '8px', zIndex: 10 }}>
                    <button onClick={(e) => startEdit(e, project)} style={{ backgroundColor: '#ff6600', color: '#fff', border: 'none', borderRadius: '6px', padding: '0.4rem 0.8rem', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}>แก้ไข</button>
                    <button onClick={(e) => handleDelete(e, project.id)} style={{ backgroundColor: '#e11d48', color: '#fff', border: 'none', borderRadius: '6px', padding: '0.4rem 0.6rem', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}>✕</button>
                  </div>
                )}
                
                <h3 style={{ color: '#fff', fontSize: '1.35rem', fontWeight: '700', marginBottom: '0.5rem', lineHeight: '1.3', paddingRight: isAdmin ? '90px' : '0' }}>{project.title}</h3>
                <h4 style={{ color: '#ff6600', fontSize: '0.95rem', fontWeight: '600', marginBottom: '1.5rem' }}>{project.role}</h4>
                <p style={{ color: '#bbb', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.7', flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{project.description}</p>
                
                <div style={{ fontSize: '0.85rem', color: '#888', padding: '1.2rem', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <strong style={{ color: '#ddd', display: 'block', marginBottom: '5px' }}>Tech Stack:</strong>
                  <span style={{ color: '#ff6600', fontWeight: '500' }}>{project.tech}</span>
                </div>
              </div>
            );
          }) : <p style={{ color: '#888', textAlign: 'center', gridColumn: '1/-1', padding: '3rem 0' }}>ไม่มีข้อมูลโปรเจกต์ในขณะนี้...</p>}

          {isAdmin && (
            <div style={{ backgroundColor: 'rgba(255, 102, 0, 0.05)', border: '2px dashed #ff6600', borderRadius: '16px', padding: '2.5rem 2rem', gridColumn: '1 / -1', marginTop: '2rem' }}>
              <h3 style={{ color: '#ff6600', marginBottom: '2rem', textAlign: 'center', fontSize: '1.4rem' }}>+ เพิ่มโปรเจกต์ใหม่</h3>
              <ProjectForm isEdit={false} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Projects;