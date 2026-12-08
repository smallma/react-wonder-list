import { useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Main from './components/Main.jsx';
import AddItem from './components/AddItem.jsx';
import { isConfigured, loadLists } from './actions/action';
import './sass/main.sass';

export function App() {
  const [data, setData] = useState({ items: [], classes: [] });
  const [error, setError] = useState('');
  const configured = isConfigured();

  const refresh = useCallback(async () => {
    try {
      setData(await loadLists());
      setError('');
    } catch {
      setError('目前無法讀取清單，請檢查 Parse 伺服器設定。');
    }
  }, []);

  useEffect(() => {
    if (configured) void refresh();
  }, [configured, refresh]);

  return (
    <div>
      <Header />
      {!configured && <p className="text-center" role="status">請先設定 Parse 伺服器與應用程式 ID。</p>}
      {error && <p className="text-center" role="alert">{error}</p>}
      <Routes>
        <Route index element={<Main {...data} onChange={refresh} />} />
        <Route path="Add" element={<AddItem classes={data.classes} configured={configured} onChange={refresh} />} />
      </Routes>
      <Footer />
    </div>
  );
}

const root = document.getElementById('react');
if (root) createRoot(root).render(<HashRouter><App /></HashRouter>);
