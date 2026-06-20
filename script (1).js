/* ============================================================
   STUDIO X LABS — COMPLETE APPLICATION LOGIC
   ============================================================ */

/* ===== STATE MANAGEMENT ===== */
const STATE = {
  currentUser: null,
  isAuthenticated: false,
  tutorChat: [],
  photoImage: null,
  videoFile: null,
};

/* Load app state from localStorage */
function loadState(){
  const saved = localStorage.getItem('studioX_user');
  if (saved){
    STATE.currentUser = JSON.parse(saved);
    STATE.isAuthenticated = true;
  }
}

function saveState(){
  if (STATE.currentUser){
    localStorage.setItem('studioX_user', JSON.stringify(STATE.currentUser));
  }
}

/* ===== COURSES DATA ===== */
const COURSES = [
  {
    id: 'coding',
    name: 'Web Development',
    icon: '</br>',
    desc: 'Learn HTML, CSS, and JavaScript to build responsive web applications.',
    lessons: [
      { id: 1, name: 'HTML Fundamentals', xp: 50 },
      { id: 2, name: 'CSS Styling', xp: 50 },
      { id: 3, name: 'JavaScript Basics', xp: 75 },
      { id: 4, name: 'DOM Manipulation', xp: 75 },
      { id: 5, name: 'Advanced JS', xp: 100 }
    ]
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    icon: '⚛',
    desc: 'Understand neural networks, deep learning, and AI applications.',
    lessons: [
      { id: 1, name: 'AI Fundamentals', xp: 60 },
      { id: 2, name: 'Neural Networks', xp: 80 },
      { id: 3, name: 'Deep Learning', xp: 100 },
      { id: 4, name: 'NLP Basics', xp: 90 },
      { id: 5, name: 'Model Training', xp: 110 }
    ]
  },
  {
    id: 'music',
    name: 'Music Production',
    icon: '♪',
    desc: 'Master music theory, composition, and digital production.',
    lessons: [
      { id: 1, name: 'Music Theory 101', xp: 50 },
      { id: 2, name: 'Chord Progressions', xp: 60 },
      { id: 3, name: 'Melody Writing', xp: 70 },
      { id: 4, name: 'DAW Essentials', xp: 80 },
      { id: 5, name: 'Mixing & Mastering', xp: 100 }
    ]
  },
  {
    id: 'photo',
    name: 'Photo Editing',
    icon: '◎',
    desc: 'Professional photo editing, color grading, and retouching.',
    lessons: [
      { id: 1, name: 'Exposure & Contrast', xp: 50 },
      { id: 2, name: 'Color Grading', xp: 70 },
      { id: 3, name: 'Retouching', xp: 80 },
      { id: 4, name: 'Advanced Filters', xp: 90 },
      { id: 5, name: 'Portfolio Building', xp: 100 }
    ]
  },
  {
    id: 'video',
    name: 'Video Production',
    icon: '▶',
    desc: 'Video editing, transitions, color correction, and effects.',
    lessons: [
      { id: 1, name: 'Editing Basics', xp: 50 },
      { id: 2, name: 'Transitions & FX', xp: 70 },
      { id: 3, name: 'Color Grading', xp: 80 },
      { id: 4, name: 'Sound Design', xp: 85 },
      { id: 5, name: 'Motion Graphics', xp: 110 }
    ]
  }
];

/* ===== ACHIEVEMENTS / BADGES ===== */
const BADGES = [
  { id: 'first-course', name: 'First Steps', icon: '🎯', desc: 'Complete your first course' },
  { id: 'century', name: 'Century Club', icon: '💯', desc: 'Earn 100 XP' },
  { id: 'all-courses', name: 'Polymath', icon: '📚', desc: 'Enroll in all courses' },
  { id: 'speed-learner', name: 'Speed Learner', icon: '⚡', desc: 'Complete 5 lessons in one day' },
  { id: 'consistent', name: 'Consistent', icon: '🔥', desc: 'Learn for 7 days straight' }
];

/* ===== PARTICLE CANVAS ===== */
(function particles(){
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, particlesArr = [];
  const COLORS = ['rgba(168,85,247,', 'rgba(34,211,238,', 'rgba(99,102,241,'];

  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function makeParticles(){
    const count = Math.min(80, Math.floor((w * h) / 18000));
    particlesArr = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.2
    }));
  }

  function step(){
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, w, h);
    particlesArr.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(step);
  }

  window.addEventListener('resize', () => { resize(); makeParticles(); });
  resize();
  makeParticles();
  step();
})();

/* ===== CLOCK ===== */
(function clock(){
  const el = document.getElementById('clock');
  if (!el) return;
  function tick(){
    const d = new Date();
    el.textContent = d.toLocaleTimeString('en-GB', { hour12: false });
  }
  tick();
  setInterval(tick, 1000);
})();

/* ===== AUTH SYSTEM ===== */
const authModal = document.getElementById('authModal');
const appShell = document.getElementById('appShell');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

document.getElementById('switchToSignup').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('loginScreen').hidden = true;
  document.getElementById('signupScreen').hidden = false;
});

document.getElementById('switchToLogin').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('signupScreen').hidden = true;
  document.getElementById('loginScreen').hidden = false;
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;
  
  const users = JSON.parse(localStorage.getItem('studioX_users')) || [];
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user){
    STATE.currentUser = user;
    STATE.isAuthenticated = true;
    authModal.hidden = true;
    appShell.hidden = false;
    initApp();
  } else {
    alert('Invalid credentials. Please sign up first.');
  }
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const username = document.getElementById('signupUsername').value;
  const password = document.getElementById('signupPassword').value;
  const confirm = document.getElementById('signupPasswordConfirm').value;
  
  if (password !== confirm){
    alert('Passwords do not match');
    return;
  }
  
  const users = JSON.parse(localStorage.getItem('studioX_users')) || [];
  if (users.find(u => u.username === username)){
    alert('Username already taken');
    return;
  }
  
  const newUser = {
    id: 'STU-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    username,
    password,
    displayName: name,
    bio: '',
    avatar: null,
    xp: 0,
    completedLessons: [],
    enrolledCourses: [],
    projects: [],
    badges: [],
    studyHours: 0,
    settings: {
      darkMode: true,
      theme: 'violet',
      animations: true,
      sound: true,
      voice: true,
      language: 'en'
    },
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  localStorage.setItem('studioX_users', JSON.stringify(users));
  
  STATE.currentUser = newUser;
  STATE.isAuthenticated = true;
  authModal.hidden = true;
  appShell.hidden = false;
  initApp();
});

/* ===== LOGOUT ===== */
document.getElementById('logoutBtn').addEventListener('click', () => {
  STATE.currentUser = null;
  STATE.isAuthenticated = false;
  STATE.tutorChat = [];
  authModal.hidden = false;
  appShell.hidden = true;
  loginForm.reset();
  document.getElementById('loginScreen').hidden = false;
  document.getElementById('signupScreen').hidden = true;
});

/* ===== INITIALIZATION ===== */
loadState();

if (STATE.isAuthenticated){
  authModal.hidden = true;
  appShell.hidden = false;
} else {
  authModal.hidden = false;
  appShell.hidden = true;
}

function initApp(){
  updateUI();
  setupNavigation();
  setupDashboard();
  setupCourses();
  setupLeaderboard();
  setupTutor();
  setupPhotoEditor();
  setupVideoEditor();
  setupProfile();
  setupSettings();
  setupProjects();
}

/* ===== UPDATE UI ===== */
function updateUI(){
  const u = STATE.currentUser;
  const initials = (u.displayName.split(' ').map(n => n[0]).join('')).toUpperCase().substr(0, 2);
  
  document.getElementById('avatarInitials').textContent = initials;
  document.getElementById('sidebarUsername').textContent = u.displayName.substr(0, 15);
  document.getElementById('welcomeMsg').textContent = `Welcome back, ${u.displayName.split(' ')[0]}`;
  
  // Update sidebar avatar
  if (u.avatar){
    document.getElementById('sidebarAvatar').style.backgroundImage = `url(${u.avatar})`;
  }
}

/* ===== NAVIGATION ===== */
function setupNavigation(){
  const navItems = document.querySelectorAll('.nav-item');
  const panels = document.querySelectorAll('.panel, .chat-section');
  
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const panelName = item.dataset.panel;
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      
      panels.forEach(p => {
        if (p.id === panelName + 'Panel'){
          p.hidden = false;
          if (panelName === 'ai-tutor') renderTutorChat();
        } else {
          p.hidden = true;
        }
      });
      
      closeSidebarMobile();
    });
  });
  
  // Mobile sidebar
  document.getElementById('openSidebar').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarScrim').classList.add('show');
  });
  
  document.getElementById('sidebarScrim').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarScrim').classList.remove('show');
  });
}

function closeSidebarMobile(){
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarScrim').classList.remove('show');
}

/* ===== DASHBOARD ===== */
function setupDashboard(){
  renderDashboard();
  
  // Draw analytics chart
  setTimeout(() => drawAnalyticsChart(), 100);
}

function renderDashboard(){
  const u = STATE.currentUser;
  const enrolled = u.enrolledCourses.length;
  const completed = u.completedLessons.length;
  const totalLessons = COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
  const progress = Math.round((completed / totalLessons) * 100);
  
  document.getElementById('dashXP').textContent = u.xp;
  document.getElementById('dashXPBar').style.width = Math.min(u.xp / 10, 100) + '%';
  document.getElementById('dashCourses').textContent = enrolled;
  document.getElementById('dashLessons').textContent = completed;
  document.getElementById('dashProgress').textContent = progress + '%';
  document.getElementById('dashProgressBar').style.width = progress + '%';
  
  // Active courses
  const courseList = document.getElementById('activeCoursesList');
  courseList.innerHTML = '';
  u.enrolledCourses.forEach(courseId => {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return;
    const completed = u.completedLessons.filter(l => l.courseId === courseId).length;
    const total = course.lessons.length;
    const pct = Math.round((completed / total) * 100);
    
    const item = document.createElement('div');
    item.className = 'course-item';
    item.innerHTML = `
      <h4>${course.name}</h4>
      <p>${completed}/${total} lessons completed</p>
      <div style="height:4px; background:rgba(255,255,255,.1); border-radius:2px; margin:8px 0; overflow:hidden;">
        <div style="height:100%; width:${pct}%; background:linear-gradient(90deg, var(--theme-accent), var(--cyan));"></div>
      </div>
      <span class="course-progress">${pct}% complete</span>
    `;
    courseList.appendChild(item);
  });
  
  // Activity log
  const activityLog = document.getElementById('activityLog');
  activityLog.innerHTML = '';
  if (u.completedLessons.length === 0){
    activityLog.innerHTML = '<p style="color:var(--text-2)">No activity yet. Enroll in a course to get started!</p>';
  } else {
    u.completedLessons.slice(-5).reverse().forEach(lesson => {
      const course = COURSES.find(c => c.id === lesson.courseId);
      const lessonName = course?.lessons.find(l => l.id === lesson.lessonId)?.name || 'Unknown';
      const item = document.createElement('div');
      item.className = 'activity-item';
      item.innerHTML = `
        <strong>${course?.name}</strong> → ${lessonName} <span style="color:var(--cyan)">+${lesson.xp} XP</span>
        <div class="activity-time">${new Date(lesson.completedAt).toLocaleDateString()}</div>
      `;
      activityLog.appendChild(item);
    });
  }
}

function drawAnalyticsChart(){
  const canvas = document.getElementById('analyticsChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.offsetWidth;
  const height = 300;
  canvas.width = width;
  canvas.height = height;
  
  const u = STATE.currentUser;
  const courseIds = [...new Set(u.completedLessons.map(l => l.courseId))];
  const labels = courseIds.map(id => COURSES.find(c => c.id === id)?.name.substr(0, 6)) || [];
  const data = courseIds.map(id => u.completedLessons.filter(l => l.courseId === id).length);
  
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const maxValue = Math.max(...data, 1);
  const barWidth = chartWidth / (data.length + 1);
  
  // Background
  ctx.fillStyle = 'rgba(168, 85, 247, 0.1)';
  ctx.fillRect(padding, padding, chartWidth, chartHeight);
  
  // Grid
  ctx.strokeStyle = 'rgba(168, 85, 247, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++){
    const y = padding + (chartHeight / 5) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }
  
  // Bars
  data.forEach((value, idx) => {
    const barHeight = (value / maxValue) * chartHeight;
    const x = padding + (idx + 1) * barWidth;
    const y = height - padding - barHeight;
    
    const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
    gradient.addColorStop(0, '#a855f7');
    gradient.addColorStop(1, '#22d3ee');
    ctx.fillStyle = gradient;
    ctx.fillRect(x - barWidth / 3, y, barWidth * 0.6, barHeight);
    
    // Label
    ctx.fillStyle = '#b9b8d6';
    ctx.font = '12px JetBrains Mono';
    ctx.textAlign = 'center';
    ctx.fillText(labels[idx] || 'C' + idx, x, height - padding + 20);
  });
  
  // Axes
  ctx.strokeStyle = '#7d7ca0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();
}

/* ===== COURSES ===== */
function setupCourses(){
  renderCourseGrid();
  document.getElementById('closeCourseModal').addEventListener('click', () => {
    document.getElementById('courseModal').hidden = true;
  });
}

function renderCourseGrid(){
  const grid = document.getElementById('courseGrid');
  grid.innerHTML = '';
  
  COURSES.forEach((course, idx) => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.style.animationDelay = (idx * 0.05) + 's';
    
    const isEnrolled = STATE.currentUser.enrolledCourses.includes(course.id);
    const completed = STATE.currentUser.completedLessons.filter(l => l.courseId === course.id).length;
    
    card.innerHTML = `
      <div class="course-icon">${course.icon}</div>
      <h3>${course.name}</h3>
      <p>${course.desc}</p>
      <div class="course-meta">
        <span class="course-lessons">${course.lessons.length} lessons</span>
        <span class="course-xp">${course.lessons.reduce((sum, l) => sum + l.xp, 0)} XP</span>
      </div>
      <p style="margin-top:10px; font-size:.8rem; color:var(--text-2);">
        ${isEnrolled ? `${completed}/${course.lessons.length} completed` : 'Not enrolled'}
      </p>
    `;
    
    card.addEventListener('click', () => showCourseDetail(course));
    grid.appendChild(card);
  });
}

function showCourseDetail(course){
  const u = STATE.currentUser;
  const isEnrolled = u.enrolledCourses.includes(course.id);
  
  const detail = document.getElementById('courseDetail');
  detail.innerHTML = `
    <h2>${course.name}</h2>
    <p class="course-desc">${course.desc}</p>
    <p style="margin-bottom:16px;">
      <strong>Total XP:</strong> ${course.lessons.reduce((sum, l) => sum + l.xp, 0)}
    </p>
    
    <h3 style="margin-top:20px;">Lessons</h3>
    <div class="lesson-list">
      ${course.lessons.map((lesson, idx) => {
        const completed = u.completedLessons.find(l => l.courseId === course.id && l.lessonId === lesson.id);
        return `
          <div class="lesson-item" style="background: ${completed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,.03)'}; border-left-color: ${completed ? '#10b981' : 'var(--theme-accent)'};">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span><strong>${lesson.name}</strong> ${completed ? '✓' : ''}</span>
              <span style="color:var(--cyan); font-size:.75rem;">+${lesson.xp} XP</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
    
    <button class="btn btn-primary" style="margin-top:20px;" id="enrollBtn">
      ${isEnrolled ? 'Complete a Lesson' : 'Enroll Now'}
    </button>
  `;
  
  document.getElementById('enrollBtn').addEventListener('click', () => {
    if (!isEnrolled){
      u.enrolledCourses.push(course.id);
      saveState();
      renderCourseGrid();
      renderDashboard();
    } else {
      // Complete random lesson for demo
      const lessons = course.lessons;
      const lesson = lessons[Math.floor(Math.random() * lessons.length)];
      const alreadyDone = u.completedLessons.find(l => l.courseId === course.id && l.lessonId === lesson.id);
      
      if (!alreadyDone){
        u.completedLessons.push({
          courseId: course.id,
          lessonId: lesson.id,
          xp: lesson.xp,
          completedAt: new Date().toISOString()
        });
        u.xp += lesson.xp;
        
        // Check for achievements
        checkAchievements();
        saveState();
        renderDashboard();
        renderCourseGrid();
        alert(`Congratulations! You earned ${lesson.xp} XP for "${lesson.name}"`);
      } else {
        alert('You already completed this lesson!');
      }
    }
    showCourseDetail(course);
  });
  
  document.getElementById('courseModal').hidden = false;
}

function checkAchievements(){
  const u = STATE.currentUser;
  const totalLessons = COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
  
  // First course
  if (u.enrolledCourses.length >= 1 && !u.badges.includes('first-course')){
    u.badges.push('first-course');
  }
  
  // 100 XP
  if (u.xp >= 100 && !u.badges.includes('century')){
    u.badges.push('century');
  }
  
  // All courses
  if (u.enrolledCourses.length === COURSES.length && !u.badges.includes('all-courses')){
    u.badges.push('all-courses');
  }
}

/* ===== LEADERBOARD ===== */
function setupLeaderboard(){
  renderLeaderboard();
}

function renderLeaderboard(){
  const allUsers = JSON.parse(localStorage.getItem('studioX_users')) || [];
  const sorted = allUsers.sort((a, b) => b.xp - a.xp).slice(0, 20);
  
  const tbody = document.getElementById('leaderboardBody');
  tbody.innerHTML = '';
  
  sorted.forEach((user, idx) => {
    const badgeCount = user.badges ? user.badges.length : 0;
    let rankClass = '';
    if (idx === 0) rankClass = 'gold';
    else if (idx === 1) rankClass = 'silver';
    else if (idx === 2) rankClass = 'bronze';
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><span class="rank-badge ${rankClass}">#${idx + 1}</span></td>
      <td>
        <strong>${user.displayName}</strong><br>
        <span style="font-size:.75rem; color:var(--text-2);">@${user.username}</span>
      </td>
      <td><strong>${user.xp}</strong></td>
      <td>${user.enrolledCourses.length || 0}</td>
      <td>${badgeCount}</td>
    `;
    tbody.appendChild(row);
  });
}

/* ===== AI TUTOR ===== */
function setupTutor(){
  const input = document.getElementById('tutorInput');
  const send = document.getElementById('tutorSend');
  
  send.addEventListener('click', sendTutorMessage);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey){
      e.preventDefault();
      sendTutorMessage();
    }
  });
  
  document.getElementById('clearTutorChat').addEventListener('click', () => {
    STATE.tutorChat = [];
    renderTutorChat();
  });
}

function sendTutorMessage(){
  const input = document.getElementById('tutorInput');
  const text = input.value.trim();
  if (!text) return;
  
  STATE.tutorChat.push({ role: 'user', text });
  input.value = '';
  renderTutorChat();
  
  document.getElementById('tutorTyping').hidden = false;
  setTimeout(() => {
    const reply = askTutor(text);
    STATE.tutorChat.push({ role: 'tutor', text: reply });
    document.getElementById('tutorTyping').hidden = true;
    renderTutorChat();
    speak(reply);
  }, 800 + Math.random() * 400);
}

function renderTutorChat(){
  const chat = document.getElementById('tutorChat');
  chat.innerHTML = '';
  STATE.tutorChat.forEach(msg => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${msg.role === 'tutor' ? 'ai' : 'user'}`;
    msgDiv.innerHTML = `
      <div class="msg-bubble">${msg.text}</div>
      <div class="msg-time">${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
    `;
    chat.appendChild(msgDiv);
  });
  chat.scrollTop = chat.scrollHeight;
}

function askTutor(input){
  const lower = input.toLowerCase();
  
  if (/hello|hi|hey/.test(lower)){
    return "Hello! I'm your AI tutor. I can help you with coding, AI, music, photo editing, video editing, and more. What would you like to learn?";
  }
  if (/javascript|coding|html|css|web/.test(lower)){
    return "JavaScript is a versatile language for web development. You can use it for DOM manipulation, async operations, and much more. Would you like to learn about a specific topic like arrays, objects, or promises?";
  }
  if (/music|chord|theory|production/.test(lower)){
    return "Music production combines theory and technical skills. Key concepts include chord progressions (I-IV-V is a classic), melody writing, and mixing. What aspect interests you most?";
  }
  if (/photo|editing|filter|color/.test(lower)){
    return "Photo editing is about enhancing your images through exposure, contrast, saturation, and color grading. The rule of thirds helps with composition. Try adjusting one element at a time to see its effect.";
  }
  if (/video|editing|transition|timeline/.test(lower)){
    return "Video editing requires managing clips on a timeline, adding transitions, and color grading. A standard transition length is 300ms. Keep cuts on beat for better pacing. Practice with short clips first!";
  }
  if (/motivation|tired|stuck|help/.test(lower)){
    return "I understand learning can be challenging. Break your goal into smaller lessons, take breaks, and celebrate small wins. Every master was once a beginner. You're doing great!";
  }
  
  return "Great question! That's a bit outside my immediate expertise, but I'd recommend exploring our courses for deeper knowledge. Which course interests you?";
}

function speak(text){
  if (!STATE.currentUser.settings.voice || !('speechSynthesis' in window)) return;
  const clean = text.replace(/[<>]/g, '');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.rate = 1.05;
  utter.pitch = 1.0;
  utter.volume = 0.8;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

/* ===== PHOTO EDITOR ===== */
function setupPhotoEditor(){
  const upload = document.getElementById('photoUpload');
  const canvas = document.getElementById('photoCanvas');
  const ctx = canvas.getContext('2d');
  
  upload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        STATE.photoImage = img;
        canvas.width = 600;
        canvas.height = 400;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        document.getElementById('photoPlaceholder').style.display = 'none';
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
  
  ['photoBrightness', 'photoContrast', 'photoSaturation'].forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener('input', () => {
      const labelId = id.replace('photo', '').toLowerCase();
      document.getElementById(labelId + 'Val').textContent = input.value;
      updatePhotoFilters();
    });
  });
  
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => applyPhotoFilter(btn.dataset.filter));
  });
  
  document.getElementById('photoExport').addEventListener('click', () => {
    const canvas = document.getElementById('photoCanvas');
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'studio-x-edited-photo.png';
    link.click();
  });
}

function updatePhotoFilters(){
  if (!STATE.photoImage) return;
  const canvas = document.getElementById('photoCanvas');
  const ctx = canvas.getContext('2d');
  const b = parseInt(document.getElementById('photoBrightness').value);
  const c = parseInt(document.getElementById('photoContrast').value);
  const s = parseInt(document.getElementById('photoSaturation').value);
  
  ctx.filter = `brightness(${100 + b}%) contrast(${100 + c}%) saturate(${100 + s}%)`;
  ctx.drawImage(STATE.photoImage, 0, 0, canvas.width, canvas.height);
}

function applyPhotoFilter(filter){
  if (!STATE.photoImage) return;
  const canvas = document.getElementById('photoCanvas');
  const ctx = canvas.getContext('2d');
  
  if (filter === 'grayscale'){
    ctx.filter = 'grayscale(100%)';
  } else if (filter === 'sepia'){
    ctx.filter = 'sepia(100%)';
  } else if (filter === 'blur'){
    ctx.filter = 'blur(5px)';
  } else if (filter === 'reset'){
    ctx.filter = 'none';
    document.getElementById('photoBrightness').value = 0;
    document.getElementById('photoContrast').value = 0;
    document.getElementById('photoSaturation').value = 0;
    document.getElementById('brightnessVal').textContent = '0';
    document.getElementById('contrastVal').textContent = '0';
    document.getElementById('saturationVal').textContent = '0';
  }
  
  ctx.drawImage(STATE.photoImage, 0, 0, canvas.width, canvas.height);
}

/* ===== VIDEO EDITOR ===== */
function setupVideoEditor(){
  const upload = document.getElementById('videoUpload');
  const preview = document.getElementById('videoPreview');
  
  upload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const url = URL.createObjectURL(file);
    preview.src = url;
    STATE.videoFile = file;
    document.getElementById('videoPlaceholder').style.display = 'none';
    
    preview.addEventListener('loadedmetadata', () => {
      document.getElementById('videoTrimEnd').value = preview.duration.toFixed(1);
    });
  });
  
  document.getElementById('videoApplyChanges').addEventListener('click', () => {
    alert('Trim and transitions would be applied in a production environment with video processing library.');
  });
  
  document.getElementById('videoExport').addEventListener('click', () => {
    if (!STATE.videoFile){
      alert('Please upload a video first');
      return;
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(STATE.videoFile);
    link.download = 'studio-x-edited-video.mp4';
    link.click();
  });
}

/* ===== PROJECTS ===== */
function setupProjects(){
  renderProjects();
  
  document.getElementById('newProjectBtn').addEventListener('click', () => {
    const name = prompt('Project name:');
    if (!name) return;
    
    const type = prompt('Project type (photo/video/music/code):') || 'other';
    const project = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      type,
      createdAt: new Date().toISOString(),
      status: 'In Progress'
    };
    
    STATE.currentUser.projects.push(project);
    saveState();
    renderProjects();
  });
}

function renderProjects(){
  const tbody = document.getElementById('projectsBody');
  tbody.innerHTML = '';
  
  STATE.currentUser.projects.forEach(project => {
    const row = document.createElement('tr');
    const date = new Date(project.createdAt).toLocaleDateString();
    row.innerHTML = `
      <td><strong>${project.name}</strong></td>
      <td>${project.type}</td>
      <td>${date}</td>
      <td><span style="color:var(--cyan);">${project.status}</span></td>
      <td>
        <button class="btn btn-ghost action-btn" onclick="deleteProject('${project.id}')">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function deleteProject(id){
  STATE.currentUser.projects = STATE.currentUser.projects.filter(p => p.id !== id);
  saveState();
  renderProjects();
}

window.deleteProject = deleteProject;

/* ===== PROFILE ===== */
function setupProfile(){
  renderProfile();
  
  document.getElementById('editProfileBtn').addEventListener('click', () => {
    const modal = document.getElementById('editProfileModal');
    const u = STATE.currentUser;
    document.getElementById('editName').value = u.displayName;
    document.getElementById('editBio').value = u.bio || '';
    modal.hidden = false;
  });
  
  document.getElementById('closeEditProfile').addEventListener('click', () => {
    document.getElementById('editProfileModal').hidden = true;
  });
  
  document.getElementById('editProfileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const u = STATE.currentUser;
    u.displayName = document.getElementById('editName').value;
    u.bio = document.getElementById('editBio').value;
    
    const avatarInput = document.getElementById('avatarUpload');
    if (avatarInput.files[0]){
      const reader = new FileReader();
      reader.onload = (event) => {
        u.avatar = event.target.result;
        saveState();
        renderProfile();
        updateUI();
        document.getElementById('editProfileModal').hidden = true;
      };
      reader.readAsDataURL(avatarInput.files[0]);
    } else {
      saveState();
      renderProfile();
      updateUI();
      document.getElementById('editProfileModal').hidden = true;
    }
  });
}

function renderProfile(){
  const u = STATE.currentUser;
  const initials = (u.displayName.split(' ').map(n => n[0]).join('')).toUpperCase().substr(0, 2);
  const totalLessons = COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
  const completed = u.completedLessons.length;
  const completedCourses = u.enrolledCourses.filter(cid => {
    const lessons = COURSES.find(c => c.id === cid)?.lessons || [];
    return lessons.every(l => u.completedLessons.find(cl => cl.courseId === cid && cl.lessonId === l.id));
  }).length;
  
  document.getElementById('profileAvatarLarge').textContent = initials;
  if (u.avatar) document.getElementById('profileAvatarLarge').style.backgroundImage = `url(${u.avatar})`;
  
  document.getElementById('profileDisplayName').textContent = u.displayName;
  document.getElementById('profileUsername').textContent = '@' + u.username;
  document.getElementById('profileBio').textContent = u.bio || 'No bio yet';
  document.getElementById('profileStudentID').textContent = u.id;
  
  document.getElementById('profileXP').textContent = u.xp;
  document.getElementById('profileBadges').textContent = u.badges.length;
  document.getElementById('profileCoursesCompleted').textContent = completedCourses;
  document.getElementById('profileStudyHours').textContent = Math.floor(Math.random() * 50) + 'h';
  
  const badgesGrid = document.getElementById('badgesGrid');
  badgesGrid.innerHTML = '';
  BADGES.forEach(badge => {
    const hasBadge = u.badges.includes(badge.id);
    const div = document.createElement('div');
    div.className = 'badge';
    div.style.opacity = hasBadge ? 1 : 0.4;
    div.innerHTML = `
      <div class="badge-icon">${badge.icon}</div>
      <div class="badge-name">${badge.name}</div>
    `;
    badgesGrid.appendChild(div);
  });
}

/* ===== SETTINGS ===== */
function setupSettings(){
  const u = STATE.currentUser.settings;
  
  document.getElementById('darkModeToggle').checked = u.darkMode;
  document.getElementById('themeSelect').value = u.theme;
  document.getElementById('animationsToggle').checked = u.animations;
  document.getElementById('soundToggle').checked = u.sound;
  document.getElementById('voiceToggle').checked = u.voice;
  document.getElementById('languageSelect').value = u.language;
  
  document.getElementById('darkModeToggle').addEventListener('change', () => {
    u.darkMode = document.getElementById('darkModeToggle').checked;
    applySettings();
  });
  
  document.getElementById('themeSelect').addEventListener('change', () => {
    u.theme = document.getElementById('themeSelect').value;
    applySettings();
  });
  
  ['animationsToggle', 'soundToggle', 'voiceToggle'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => {
      const key = id.replace('Toggle', '').toLowerCase();
      u[key] = document.getElementById(id).checked;
      saveState();
    });
  });
  
  document.getElementById('languageSelect').addEventListener('change', () => {
    u.language = document.getElementById('languageSelect').value;
    saveState();
  });
  
  document.getElementById('resetAppBtn').addEventListener('click', () => {
    if (confirm('This will clear all your data. Are you sure?')){
      localStorage.removeItem('studioX_users');
      localStorage.removeItem('studioX_user');
      location.reload();
    }
  });
}

function applySettings(){
  const u = STATE.currentUser.settings;
  const theme = u.theme;
  
  const themeColors = {
    violet: { accent: '#a855f7', glow: '#a855f7' },
    cyan: { accent: '#22d3ee', glow: '#22d3ee' },
    pink: { accent: '#f472b6', glow: '#f472b6' },
    green: { accent: '#10b981', glow: '#10b981' }
  };
  
  const colors = themeColors[theme];
  document.documentElement.style.setProperty('--theme-accent', colors.accent);
  document.documentElement.style.setProperty('--theme-accent-glow', `0 0 24px rgba(${colors.accent})`);
  
  saveState();
}

// Initialize app on load
if (STATE.isAuthenticated){
  initApp();
}
