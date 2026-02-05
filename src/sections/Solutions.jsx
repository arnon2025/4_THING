import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const solutions = [
    {
        category: 'Enterprise Research',
        title: 'Data-Driven Decision Making',
        points: [
            'Business Intelligence Dashboards',
            'Predicitve Market Analysis',
            'Consumer Behavior Modeling'
        ],
        image: '📊'
    },
    {
        category: 'Digital Transformation',
        title: 'Modernizing Legacy Systems',
        points: [
            'Cloud-Native Architecture',
            'API Integration & Development',
            'Scalable Backend Infrastructure'
        ],
        image: '🚀'
    }
];

const Solutions = () => {
    return (
        <section id="solutions">
            <div className="container">
                <div className="flex justify-between items-center" style={{ marginBottom: '3rem', flexWrap: 'wrap', gap: '20px' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ maxWidth: '600px' }}
                    >
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                            โซลูชั่นที่ตอบโจทย์ <span className="text-primary">ทุกอุตสาหกรรม</span>
                        </h2>
                        <p className="text-dim">
                            เรานำความเชี่ยวชาญด้านเทคโนโลยีมาประยุกต์ใช้เพื่อสร้างประสิทธิภาพสูงสุดให้กับธุรกิจในยุคดิจิทัล
                            ไม่ว่าจะเป็น Startup หรือ Enterprise ขนาดใหญ่
                        </p>
                    </motion.div>
                    <motion.a
                        href="#contact"
                        whileHover={{ x: 10 }}
                        className="text-secondary"
                        style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        ขอคำปรึกษาจากผู้เชี่ยวชาญ <ArrowRight size={20} />
                    </motion.a>
                </div>

                <div className="grid-2">
                    {solutions.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="glass-card" style={{ height: '100%' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: 'var(--secondary)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', display: 'block' }}>
                                    {item.category}
                                </span>
                                <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{item.image}</div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>{item.title}</h3>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {item.points.map((point, idx) => (
                                        <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                                            <CheckCircle2 size={18} style={{ color: 'var(--primary)' }} />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solutions;
