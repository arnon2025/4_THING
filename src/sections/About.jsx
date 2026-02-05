import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about">
            <div className="container">
                <div className="grid-2 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div style={{ background: 'rgba(0, 116, 217, 0.1)', display: 'inline-block', padding: '6px 12px', borderRadius: '6px', color: 'var(--secondary)', fontWeight: 'bold', fontSize: '0.75rem', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
                            Discover Our Story
                        </div>
                        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                            เราคือ <span style={{ color: 'var(--primary)' }}>Things Analytic</span>
                        </h2>
                        <p className="text-dim" style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                            ก่อตั้งขึ้นด้วยความมุ่งมั่นที่จะเป็นผู้นำด้านการพัฒนาซอฟต์แวร์และนวัตกรรมดิจิทัลในประเทศไทย
                            เราเชี่ยวชาญในการวิเคราะห์ข้อมูล (Data Analytics) และการพัฒนาโปรแกรมที่ตอบโจทย์ธุรกิจสมัยใหม่
                        </p>
                        <p className="text-dim" style={{ marginBottom: '2rem' }}>
                            ด้วยทีมงานโปรแกรมเมอร์มืออาชีพ เราไม่เพียงแต่สร้างซอฟต์แวร์ แต่เราสร้าง "โซลูชั่น"
                            ที่เปลี่ยนความท้าทายให้เป็นโอกาสในการเติบโตของธุรกิจคุณ
                        </p>
                        <div className="flex gap-8">
                            <div>
                                <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '0.2rem' }}>10+</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Years Experience</p>
                            </div>
                            <div>
                                <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '0.2rem' }}>150+</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Projects Done</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="glass-card">
                            <h3 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Vision & Mission</h3>
                            <p className="text-dim" style={{ fontStyle: 'italic' }}>
                                "มุ่งสู่การเป็นพันธมิตรที่น่าเชื่อถือที่สุด ในการขับเคลื่อนนวัตกรรมเทคโนโลยีเพื่อเพิ่มขีดความสามารถในการแข่งขันระดับสากล"
                            </p>
                        </div>
                        <div style={{ position: 'absolute', top: '20px', left: '20px', width: '100%', height: '100%', border: '2px solid rgba(0, 116, 217, 0.2)', borderRadius: '16px', zIndex: -1 }}></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
