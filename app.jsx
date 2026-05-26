const { useState, useEffect, useRef, useCallback } = React;

// ===== CONSTANTS =====
const WORKOUT_ICONS = {
  'Strength': '💪',
  'Cardio': '🏃',
  'Core': '🔥',
  'Flexibility': '🧘',
  'HIIT': '⚡',
  'Custom': '🏋️',
};

const QUICK_WORKOUTS = [
  { name: 'Push Up', category: 'Strength', icon: '💪' },
  { name: 'Sit Up', category: 'Core', icon: '🔥' },
  { name: 'Plank', category: 'Core', icon: '🔥' },
  { name: 'Jumping Jack', category: 'Cardio', icon: '🏃' },
  { name: 'Squat', category: 'Strength', icon: '💪' },
  { name: 'Running', category: 'Cardio', icon: '🏃' },
  { name: 'Pull Up', category: 'Strength', icon: '💪' },
  { name: 'Burpees', category: 'HIIT', icon: '⚡' },
  { name: 'Mountain Climber', category: 'HIIT', icon: '⚡' },
  { name: 'Stretching', category: 'Flexibility', icon: '🧘' },
];

const STORAGE_KEY = 'fittrack_todos';

// ===== HELPERS =====
const generateId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
const getTodayKey = () => new Date().toISOString().split('T')[0];

// ===== TOAST COMPONENT =====
function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <i className={`fa-solid ${t.type === 'success' ? 'fa-circle-check' : t.type === 'error' ? 'fa-circle-xmark' : 'fa-circle-info'}`}></i>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ===== NAVBAR COMPONENT =====
function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home', 'workout', 'progress', 'about'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <a href="#home" className="nav-logo" onClick={e => { e.preventDefault(); scrollTo('home'); }}>
        <div className="nav-logo-icon"><i className="fa-solid fa-bolt"></i></div>
        Fit<span>Track</span>
      </a>
      <ul className={`nav-menu${menuOpen ? ' open' : ''}`}>
        {[['home','Home'],['workout','Daily Workout'],['progress','Progress'],['about','About']].map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className={activeSection === id ? 'active' : ''}
               onClick={e => { e.preventDefault(); scrollTo(id); }}>
              {label}
            </a>
          </li>
        ))}
        <li>
          <a href="#workout" className="nav-cta"
             onClick={e => { e.preventDefault(); scrollTo('workout'); }}>
            <i className="fa-solid fa-plus"></i> Start Now
          </a>
        </li>
      </ul>
      <div className="hamburger" onClick={() => setMenuOpen(o => !o)}>
        <span style={menuOpen ? {transform:'rotate(45deg) translate(5px,5px)'} : {}}></span>
        <span style={menuOpen ? {opacity:0} : {}}></span>
        <span style={menuOpen ? {transform:'rotate(-45deg) translate(5px,-5px)'} : {}}></span>
      </div>
    </nav>
  );
}

// ===== HERO COMPONENT =====
function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section className="hero" id="home">
      <div className="hero-bg-grid"></div>
      <div className="hero-orb hero-orb-1"></div>
      <div className="hero-orb hero-orb-2"></div>
      <div className="hero-content">
        <div className="hero-badge">
          <i className="fa-solid fa-fire"></i>
          FITNESS TRACKER 2025
        </div>
        <h1 className="hero-title">
          Daily <span className="gradient-text">Workout</span><br />Tracker
        </h1>
        <p className="hero-subtitle">
          Bangun kebiasaan olahraga harian dengan konsisten. Catat, pantau, dan capai target fitness-mu setiap hari.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo('workout')}>
            <i className="fa-solid fa-dumbbell"></i> Mulai Latihan
          </button>
          <button className="btn-secondary" onClick={() => scrollTo('progress')}>
            <i className="fa-solid fa-chart-line"></i> Lihat Progress
          </button>
        </div>
        <div className="hero-stats">
          {[['10+','Jenis Olahraga'],['100%','Gratis'],['∞','Motivasi']].map(([num, label]) => (
            <div className="hero-stat" key={label}>
              <div className="hero-stat-num">{num}</div>
              <div className="hero-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== TODO ITEM COMPONENT =====
function TodoItem({ todo, onToggle, onDelete }) {
  const [removing, setRemoving] = useState(false);

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 280);
  };

  return (
    <div className={`todo-item${todo.completed ? ' completed' : ''}${removing ? ' removing' : ''}`}>
      <div
        className={`custom-checkbox${todo.completed ? ' checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        role="checkbox"
        aria-checked={todo.completed}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && onToggle(todo.id)}
      ></div>
      <div className="workout-icon">{todo.icon || '🏋️'}</div>
      <div className="todo-text-area">
        <div className="todo-text">{todo.text}</div>
        <div className="todo-category">{todo.category} • {todo.time}</div>
      </div>
      <button className="delete-btn" onClick={handleDelete} aria-label="Hapus">
        <i className="fa-solid fa-trash-can"></i>
      </button>
    </div>
  );
}

// ===== WORKOUT SECTION COMPONENT =====
function WorkoutSection({ todos, setTodos, addToast }) {
  const [inputVal, setInputVal] = useState('');
  const [category, setCategory] = useState('Strength');
  const [filter, setFilter] = useState('All');
  const inputRef = useRef(null);

  const completed = todos.filter(t => t.completed).length;
  const total = todos.length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const addTodo = () => {
    const text = inputVal.trim();
    if (!text) {
      addToast('Masukkan nama aktivitas olahraga!', 'error');
      inputRef.current?.focus();
      return;
    }
    const icon = WORKOUT_ICONS[category] || '🏋️';
    const now = new Date();
    const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const newTodo = { id: generateId(), text, category, icon, completed: false, time, date: getTodayKey() };
    // Spread operator to add new item
    setTodos(prev => [...prev, newTodo]);
    setInputVal('');
    addToast(`"${text}" ditambahkan!`, 'success');
    inputRef.current?.focus();
  };

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [setTodos]);

  const deleteTodo = useCallback((id) => {
    // Filter to remove item
    setTodos(prev => prev.filter(todo => todo.id !== id));
    addToast('Aktivitas dihapus.', 'info');
  }, [setTodos, addToast]);

  const quickAdd = (workout) => {
    const now = new Date();
    const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const newTodo = { id: generateId(), text: workout.name, category: workout.category, icon: workout.icon, completed: false, time, date: getTodayKey() };
    setTodos(prev => [...prev, newTodo]);
    addToast(`"${workout.name}" ditambahkan!`, 'success');
  };

  // Map to display filtered list
  const filtered = todos.filter(t => {
    if (filter === 'All') return true;
    if (filter === 'Active') return !t.completed;
    if (filter === 'Done') return t.completed;
    return t.category === filter;
  });

  const handleKeyDown = (e) => { if (e.key === 'Enter') addTodo(); };

  return (
    <section className="section" id="workout">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Daily Workout</div>
          <h2 className="section-title">Catat Aktivitas Harianmu</h2>
          <p className="section-subtitle">Tambahkan latihan, centang yang sudah selesai, dan pantau progressmu.</p>
        </div>

        <div className="workout-card">
          {/* Progress */}
          <div className="progress-section">
            <div className="progress-header">
              <span className="progress-label">
                <i className="fa-solid fa-fire" style={{color:'var(--neon-blue)',marginRight:'6px'}}></i>
                Progress Hari Ini
              </span>
              <span className="progress-count">{completed}/{total} selesai ({progress}%)</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{width: `${progress}%`}}></div>
            </div>
          </div>

          <div className="divider"></div>

          {/* Quick Add */}
          <div className="quick-add-section">
            <div className="quick-add-label">⚡ Quick Add</div>
            <div className="quick-chips">
              {QUICK_WORKOUTS.map(w => (
                <button key={w.name} className="quick-chip" onClick={() => quickAdd(w)}>
                  {w.icon} {w.name}
                </button>
              ))}
            </div>
          </div>

          <div className="divider"></div>

          {/* Input */}
          <div className="input-area">
            <div className="input-wrapper">
              <input
                ref={inputRef}
                className="workout-input"
                type="text"
                placeholder="Tambah aktivitas olahraga..."
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={60}
              />
              <i className="fa-solid fa-dumbbell input-icon"></i>
            </div>
            <div className="select-wrapper">
              <select className="category-select" value={category} onChange={e => setCategory(e.target.value)}>
                {Object.keys(WORKOUT_ICONS).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <i className="fa-solid fa-chevron-down select-arrow"></i>
            </div>
            <button className="add-btn" onClick={addTodo}>
              <i className="fa-solid fa-plus"></i> Tambah
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            {['All','Active','Done','Strength','Cardio','Core','Flexibility','HIIT','Custom'].map(f => (
              <button key={f} className={`filter-tab${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>
                {f} {f === 'All' ? `(${total})` : f === 'Active' ? `(${todos.filter(t=>!t.completed).length})` : f === 'Done' ? `(${completed})` : ''}
              </button>
            ))}
          </div>

          {/* Todo List */}
          <div className="todo-list">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🏋️</div>
                <div className="empty-title">
                  {filter === 'Done' ? 'Belum ada yang selesai' : 'Belum ada aktivitas'}
                </div>
                <div className="empty-subtitle">
                  {filter === 'Done' ? 'Selesaikan latihan dan centang di sini!' : 'Tambahkan olahraga pertamamu hari ini!'}
                </div>
              </div>
            ) : (
              filtered.map(todo => (
                <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== PROGRESS SECTION =====
function ProgressSection({ todos }) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const active = total - completed;
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const categoryCount = {};
  todos.forEach(t => { categoryCount[t.category] = (categoryCount[t.category] || 0) + 1; });
  const topCategory = Object.entries(categoryCount).sort((a,b) => b[1]-a[1])[0]?.[0] || '—';

  const stats = [
    { icon: '📋', iconClass: 'blue', value: total, label: 'Total Aktivitas' },
    { icon: '✅', iconClass: 'green', value: completed, label: 'Selesai' },
    { icon: '⏳', iconClass: 'orange', value: active, label: 'Belum Selesai' },
    { icon: '📊', iconClass: 'purple', value: `${rate}%`, label: 'Completion Rate' },
  ];

  return (
    <section className="section" id="progress">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Statistics</div>
          <h2 className="section-title">Progress Harianmu</h2>
          <p className="section-subtitle">Pantau statistik latihan dan lihat seberapa konsisten kamu hari ini.</p>
        </div>
        <div className="stats-grid">
          {stats.map(s => (
            <div className="stat-card" key={s.label}>
              <div className={`stat-icon ${s.iconClass}`}>{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {total > 0 && (
          <div style={{maxWidth:'720px',margin:'2rem auto 0'}}>
            <div className="workout-card">
              <div style={{marginBottom:'1rem'}}>
                <div style={{fontSize:'0.85rem',color:'var(--white-60)',fontWeight:600,marginBottom:'0.75rem',textTransform:'uppercase',letterSpacing:'0.5px'}}>
                  📊 Breakdown per Kategori
                </div>
                {Object.entries(categoryCount).map(([cat, count]) => {
                  const pct = Math.round((count / total) * 100);
                  return (
                    <div key={cat} style={{marginBottom:'0.75rem'}}>
                      <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}>
                        <span style={{fontSize:'0.85rem',color:'var(--white-80)',fontWeight:500}}>
                          {WORKOUT_ICONS[cat]} {cat}
                        </span>
                        <span style={{fontSize:'0.8rem',color:'var(--neon-blue)',fontWeight:700}}>{count} ({pct}%)</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{width:`${pct}%`}}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{display:'flex',gap:'1rem',flexWrap:'wrap'}}>
                <div style={{flex:1,minWidth:'140px',background:'var(--neon-blue-dim)',border:'1px solid rgba(0,212,255,0.2)',borderRadius:'var(--radius-md)',padding:'1rem',textAlign:'center'}}>
                  <div style={{fontSize:'1.5rem',fontWeight:800,color:'var(--neon-blue)',fontFamily:'var(--font-display)'}}>{topCategory}</div>
                  <div style={{fontSize:'0.78rem',color:'var(--white-60)',marginTop:'4px'}}>Kategori Terbanyak</div>
                </div>
                <div style={{flex:1,minWidth:'140px',background:'var(--green-dim)',border:'1px solid rgba(0,255,136,0.2)',borderRadius:'var(--radius-md)',padding:'1rem',textAlign:'center'}}>
                  <div style={{fontSize:'1.5rem',fontWeight:800,color:'var(--green-accent)',fontFamily:'var(--font-display)'}}>{rate}%</div>
                  <div style={{fontSize:'0.78rem',color:'var(--white-60)',marginTop:'4px'}}>Tingkat Penyelesaian</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ===== ABOUT SECTION =====
function AboutSection() {
  const features = [
    { icon: '⚡', title: 'Quick Add', text: 'Tambahkan 10+ jenis olahraga populer dengan satu klik. Tidak perlu mengetik manual.' },
    { icon: '✅', title: 'Checklist Modern', text: 'Tandai aktivitas yang sudah selesai dengan animasi smooth dan visual yang jelas.' },
    { icon: '📊', title: 'Statistik Real-time', text: 'Pantau progress harian, completion rate, dan breakdown per kategori secara langsung.' },
    { icon: '💾', title: 'Auto Save', text: 'Data tersimpan otomatis di browser. Tidak perlu login, tidak perlu internet.' },
    { icon: '🎯', title: 'Filter Cerdas', text: 'Filter aktivitas berdasarkan status atau kategori untuk fokus pada yang penting.' },
    { icon: '📱', title: 'Responsive', text: 'Tampilan optimal di semua perangkat — desktop, tablet, maupun smartphone.' },
  ];
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">About</div>
          <h2 className="section-title">Kenapa FitTrack?</h2>
          <p className="section-subtitle">Dirancang untuk membantu kamu membangun kebiasaan olahraga yang konsisten setiap hari.</p>
        </div>
        <div className="about-grid">
          {features.map(f => (
            <div className="about-card" key={f.title}>
              <div className="about-card-icon">{f.icon}</div>
              <div className="about-card-title">{f.title}</div>
              <div className="about-card-text">{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer>
      <div className="footer-logo">
        <div className="nav-logo-icon"><i className="fa-solid fa-bolt"></i></div>
        FitTrack
      </div>
      <p className="footer-quote">
        "The only bad workout is <span>the one that didn't happen.</span>"
      </p>
      <div className="social-links">
        {[['fa-instagram','#'],['fa-twitter','#'],['fa-youtube','#'],['fa-github','#']].map(([icon, href]) => (
          <a key={icon} href={href} className="social-link" target="_blank" rel="noopener noreferrer">
            <i className={`fa-brands ${icon}`}></i>
          </a>
        ))}
      </div>
      <p className="footer-copy">© 2025 <span>FitTrack</span>. Dibuat dengan ❤️ untuk para pejuang fitness.</p>
    </footer>
  );
}

// ===== MAIN APP =====
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Load from localStorage
  const [todos, setTodosState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Persist to localStorage whenever todos change
  const setTodos = useCallback((updater) => {
    setTodosState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  // Toast system
  const addToast = useCallback((message, type = 'info') => {
    const id = generateId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuOpen && !e.target.closest('.navbar')) setMenuOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [menuOpen]);

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <WorkoutSection todos={todos} setTodos={setTodos} addToast={addToast} />
        <ProgressSection todos={todos} />
        <AboutSection />
      </main>
      <Footer />
      <Toast toasts={toasts} />
    </>
  );
}

// ===== RENDER =====
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
