import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Solutions from './sections/Solutions';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Solutions />

        <section id="news" style={{ background: 'rgba(255, 255, 255, 0.02)' }}>
          <div className="container">
            <div className="text-center" style={{ marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>ข่าวสาร&กิจกรรม</h2>
              <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto 1.5rem' }}></div>
              <p className="text-dim">อัปเดตความเคลื่อนไหวและองค์ความรู้ใหม่ๆ จากทีมงาน Things Analytic</p>
            </div>
            <div className="grid-3">
              {[
                { title: 'เทรนด์การพัฒนา AI ในปี 2026', tag: 'Technology' },
                { title: 'Things Analytic คว้ารางวัล Innovative Startup', tag: 'News' },
                { title: 'Workshop: Data Science Essentials', tag: 'Event' }
              ].map((item, i) => (
                <div key={i} className="glass-card" style={{ padding: '0', overflow: 'hidden', cursor: 'pointer' }}>
                  <div style={{ aspectRatio: '16/9', background: 'rgba(0,116,217,0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '3rem' }}>
                    <div className="m-auto">{i === 0 ? '🤖' : i === 1 ? '🏆' : '📚'}</div>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>{item.tag}</span>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '10px' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>ติดตามรายละเอียดเนื้อหาฉบับเต็มได้เร็วๆ นี้...</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="clients">
          <div className="container">
            <div className="text-center" style={{ marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>ความไว้วางใจจากลูกค้า</h2>
              <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto' }}></div>
            </div>
            <div className="flex justify-center" style={{ flexWrap: 'wrap', gap: '60px', opacity: 0.6 }}>
              {["TECHCORP", "DATASTRAT", "SOFTFLOW", "LOGICGATE", "CLOUDNET"].map(c => (
                <span key={c} style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-0.05em' }}>{c}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="text-center" style={{ marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>ร่วมงานกับเรา</h2>
              <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto 1.5rem' }}></div>
              <p className="text-dim">เราพร้อมรับฟังและให้คำปรึกษาสำหรับทุกโปรเจกต์ของคุณ</p>
            </div>

            <div className="grid-2">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="glass-card">
                  <h4 className="text-secondary" style={{ fontWeight: 'bold', marginBottom: '10px' }}>Office Location</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>123 Technology Tower, Road 7, <br />Bangkok, Thailand</p>
                </div>
                <div className="glass-card">
                  <h4 className="text-secondary" style={{ fontWeight: 'bold', marginBottom: '10px' }}>Email Us</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>contact@thingsanalytic.com</p>
                </div>
              </div>
              <div className="glass-card" style={{ background: 'rgba(0, 116, 217, 0.05)' }}>
                <form style={{ display: 'grid', gap: '15px' }}>
                  <div className="grid-2" style={{ gap: '15px' }}>
                    <input type="text" placeholder="ชื่อ" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: 'white' }} />
                    <input type="text" placeholder="นามสกุล" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: 'white' }} />
                  </div>
                  <input type="email" placeholder="อีเมล" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: 'white' }} />
                  <textarea placeholder="รายละเอียดความต้องการ" rows="4" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', padding: '12px', borderRadius: '8px', color: 'white' }}></textarea>
                  <button className="btn-primary" type="button">ส่งข้อความหาเราเลย</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '80px', textAlign: 'center' }}>
        <div className="container">
          <p className="text-dim" style={{ fontSize: '0.9rem' }}>&copy; 2026 Things Analytic Co. Ltd. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
