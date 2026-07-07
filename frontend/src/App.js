import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/transactions')
      .then(res => {
        setTransactions(res.data.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const totalVolume = transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2);
  const totalCount = transactions.length;
  const anomalies = transactions.filter(t => t.amount > 5000);

  return (
    <div style={{ background: '#0f0f0f', minHeight: '100vh', color: '#fff', fontFamily: 'Inter, sans-serif', padding: '2rem' }}>
      
      {/* HEADER */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '600', margin: 0 }}>PAYMENT  TRACKER IA</h1>
        <p style={{ color: '#888', margin: '4px 0 0' }}>Dashboard transactions Stripe  Sandbox</p>
      </div>

      {/* METRIQUES */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.5rem', border: '1px solid #2a2a2a' }}>
          <div style={{ color: '#888', fontSize: '12px', marginBottom: '8px' }}>VOLUME TOTAL</div>
          <div style={{ fontSize: '28px', fontWeight: '600' }}>{totalVolume} EUR</div>
        </div>
        <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.5rem', border: '1px solid #2a2a2a' }}>
          <div style={{ color: '#888', fontSize: '12px', marginBottom: '8px' }}>TRANSACTIONS</div>
          <div style={{ fontSize: '28px', fontWeight: '600' }}>{totalCount}</div>
        </div>
        <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.5rem', border: anomalies.length > 0 ? '1px solid #ff4444' : '1px solid #2a2a2a' }}>
          <div style={{ color: '#888', fontSize: '12px', marginBottom: '8px' }}>ANOMALIES DÉTECTÉES</div>
          <div style={{ fontSize: '28px', fontWeight: '600', color: anomalies.length > 0 ? '#ff4444' : '#fff' }}>{anomalies.length}</div>
        </div>
      </div>

      {/* GRAPHIQUE */}
      <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.5rem', border: '1px solid #2a2a2a', marginBottom: '2rem' }}>
        <div style={{ color: '#888', fontSize: '12px', marginBottom: '1rem' }}>VOLUME PAR TRANSACTION</div>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={transactions}>
            <XAxis dataKey="description" tick={{ fontSize: 10, fill: '#888' }} />
            <YAxis tick={{ fontSize: 10, fill: '#888' }} />
            <Tooltip contentStyle={{ background: '#2a2a2a', border: 'none', borderRadius: '8px' }} />
            <Line type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* LISTE TRANSACTIONS */}
      <div style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.5rem', border: '1px solid #2a2a2a' }}>
        <div style={{ color: '#888', fontSize: '12px', marginBottom: '1rem' }}>TRANSACTIONS RÉCENTES</div>
        {loading ? (
          <div style={{ color: '#888' }}>Chargement...</div>
        ) : (
          transactions.map((t, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #2a2a2a' }}>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '500' }}>{t.description}</div>
                <div style={{ fontSize: '12px', color: '#888' }}>{t.date} à {t.heure}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>{t.amount} EUR</div>
                <div style={{
                  fontSize: '11px', padding: '3px 10px', borderRadius: '20px',
                  background: t.amount > 5000 ? '#ff444422' : '#22c55e22',
                  color: t.amount > 5000 ? '#ff4444' : '#22c55e'
                }}>
                  {t.amount > 5000 ? '⚠ Anomalie' : '✓ Normal'}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default App;