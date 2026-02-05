import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="hero relative">
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '-10%',
                width: '400px',
                height: '400px',
                background: 'rgba(0, 116, 217, 0.15)',
                borderRadius: '50%',
                filter: 'blur(100px)',
                zIndex: -1
            }}></div>

            <div className="container text-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-secondary font-bold" style={{ letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem', marginBottom: '1rem' }}>
                        Next-Gen Software Development
                    </h2>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: '800', marginBottom: '1.5rem', lineHeight: '1.1' }}>
                        Things Analytic <br />
                        <span className="gradient-text">Solutions Redefined.</span>
                    </h1>
                    <p className="text-dim" style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                        เราสร้างสรรค์ซอฟต์แวร์และนวัตกรรมทางดิจิทัล เพื่อขับเคลื่อนธุรกิจของคุณสู่ความสำเร็จในยุค AI และ Data Analytics
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="btn-primary">เริ่มต้นโครงการกับเรา</button>
                        <button className="btn-glass">ดูผลงานของเรา</button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
