import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Database, Smartphone, Cloud, Shield, Code } from 'lucide-react';

const services = [
    {
        icon: <Code size={32} />,
        title: 'Custom Software Development',
        desc: 'พัฒนาโปรแกรมตามความต้องการเฉพาะของธุรกิจ (Tailor-made) ด้วยเทคโนโลยีทันสมัย'
    },
    {
        icon: <Database size={32} />,
        title: 'Data Analytics & Engineering',
        desc: 'เปลี่ยนข้อมูลมหาศาลให้เป็นข้อมูลเชิงลึกที่ทรงพลัง เพื่อการตัดสินใจที่แม่นยำ'
    },
    {
        icon: <Layout size={32} />,
        title: 'Web Application Design',
        desc: 'สร้างสรรค์เว็บแอปพลิเคชันที่ใช้งานง่าย สวยงาม และรองรับการขยายตัวในอนาคต'
    },
    {
        icon: <Smartphone size={32} />,
        title: 'Mobile App Development',
        desc: 'พัฒนาแอปพลิเคชันมือถือทั้ง iOS และ Android เพื่อการเข้าถึงลูกค้าที่ครอบคลุม'
    },
    {
        icon: <Cloud size={32} />,
        title: 'Cloud Infrastructure',
        desc: 'ให้คำปรึกษาและวางระบบคลาวด์ เพิ่มความยืดหยุ่นและความปลอดภัยให้กับข้อมูล'
    },
    {
        icon: <Shield size={32} />,
        title: 'Software Maintenance',
        desc: 'ดูแลและบำรุงรักษาระบบให้ทำงานอย่างราบรื่น พร้อมแก้ไขปัญหาอย่างทันท่วงที'
    }
];

const Services = () => {
    return (
        <section id="services" style={{ background: 'rgba(255, 255, 255, 0.02)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>บริการของเรา</h2>
                        <div style={{ width: '60px', height: '4px', background: 'var(--primary)', margin: '0 auto 1.5rem' }}></div>
                        <p className="text-dim" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            เรามอบบริการด้านเทคโนโลยีครบวงจร เพื่อช่วยให้ธุรกิจของคุณก้าวข้ามขีดจำกัดเดิมๆ
                        </p>
                    </motion.div>
                </div>

                <div className="grid-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            style={{ transition: 'border-color 0.3s' }}
                        >
                            <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>
                                {service.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>
                                {service.title}
                            </h3>
                            <p className="text-dim" style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
                                {service.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
