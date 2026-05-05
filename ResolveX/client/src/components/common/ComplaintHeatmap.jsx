import React from 'react';

const ComplaintHeatmap = ({ complaints }) => {
    const counts = {};
    if (complaints && complaints.length > 0) {
        complaints.forEach(c => {
            const d = new Date(c.createdAt);
            const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            counts[dateStr] = (counts[dateStr] || 0) + 1;
        });
    }

    const today = new Date();0
    today.setHours(0, 0, 0, 0);
    
    // We want to show ~26 weeks (half a year).
    // Let's find the Sunday that is around 26 weeks ago.
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - (26 * 7)); // roughly 182 days
    
    // Adjust to previous Sunday
    const dayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - dayOfWeek);

    const days = [];
    let current = new Date(startDate);
    
    while (current <= today) {
        days.push(new Date(current));
        current.setDate(current.getDate() + 1);
    }

    const getLevel = (count) => {
        if (count === 0) return 0;
        if (count === 1) return 1;
        if (count === 2) return 2;
        if (count >= 3 && count <= 4) return 3;
        return 4;
    };

    const getColor = (level) => {
        switch(level) {
            case 0: return '#ebedf0';       // empty
            case 1: return '#bfdbfe';       // light blue
            case 2: return '#60a5fa';       // medium light blue
            case 3: return '#3b82f6';       // primary blue
            case 4: return '#1d4ed8';       // dark primary blue
            default: return '#ebedf0';
        }
    };

    return (
        <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0',
            marginBottom: '2rem'
        }}>
            <h3 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1.125rem', fontWeight: '600' }}>Complaint Activity Heatmap</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%', overflowX: 'auto' }}>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateRows: 'repeat(7, 12px)', 
                    gridAutoFlow: 'column', 
                    gap: '4px',
                    width: 'max-content'
                }}>
                    {days.map((day, idx) => {
                        const dateStr = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
                        const count = counts[dateStr] || 0;
                        const level = getLevel(count);
                        const color = getColor(level);

                        return (
                            <div 
                                key={idx} 
                                title={`${dateStr}: ${count} complaints`}
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    backgroundColor: color,
                                    borderRadius: '2px'
                                }}
                            />
                        );
                    })}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#6b7280', marginTop: '0.5rem' }}>
                    <span>Less</span>
                    <div style={{width: 12, height:12, backgroundColor: getColor(0), borderRadius: '2px'}}></div>
                    <div style={{width: 12, height:12, backgroundColor: getColor(1), borderRadius: '2px'}}></div>
                    <div style={{width: 12, height:12, backgroundColor: getColor(2), borderRadius: '2px'}}></div>
                    <div style={{width: 12, height:12, backgroundColor: getColor(3), borderRadius: '2px'}}></div>
                    <div style={{width: 12, height:12, backgroundColor: getColor(4), borderRadius: '2px'}}></div>
                    <span>More</span>
                </div>
            </div>
        </div>
    );
};

export default ComplaintHeatmap;
