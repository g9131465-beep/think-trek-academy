(() => {
  const modal = document.getElementById('authModal');
  const status = document.getElementById('authStatus');
  const form = document.getElementById('authForm');
  const nameField = document.getElementById('authName');
  const emailField = document.getElementById('authEmail');
  const passwordField = document.getElementById('authPassword');
  const classField = document.getElementById('authClass');
  const classWrap = document.getElementById('classWrap');
  const submit = document.getElementById('authSubmit');
  const logout = document.getElementById('logoutBtn');
  let mode = 'login';
  let client = null;

  const configured = window.TTA_SUPABASE_URL && window.TTA_SUPABASE_ANON_KEY &&
    !window.TTA_SUPABASE_URL.includes('YOUR-PROJECT') && !window.TTA_SUPABASE_ANON_KEY.includes('YOUR_');
  if (configured && window.supabase?.createClient) {
    client = window.supabase.createClient(window.TTA_SUPABASE_URL, window.TTA_SUPABASE_ANON_KEY);
  }
  function open() { modal.style.display = 'grid'; }
  function close() { modal.style.display = 'none'; }
  function say(message, error = false) { status.textContent = message; status.style.color = error ? '#b42318' : '#76698d'; }
  function setMode(next) {
    mode = next;
    const signup = mode === 'signup';
    nameField.parentElement.style.display = signup ? 'grid' : 'none';
    classWrap.style.display = signup ? 'grid' : 'none';
    submit.textContent = signup ? 'Create account' : 'Login';
    document.getElementById('showLogin').className = signup ? 'secondary' : 'primary';
    document.getElementById('showSignup').className = signup ? 'primary' : 'secondary';
    passwordField.autocomplete = signup ? 'new-password' : 'current-password';
    say(signup ? 'Create your own student account. Use an email you can access.' : 'Welcome back!');
  }
  async function loadProfile(user) {
    if (!client || !user) return;
    const { data: profile } = await client.from('profiles').select('full_name, username, class_level, role').eq('id', user.id).maybeSingle();
    if (profile) {
      const label = profile.full_name || profile.username || user.email;
      document.getElementById('authOpenBtn').textContent = label;
      if (profile.role === 'admin') showAdminPanel();
    }
  }
  function showAdminPanel() {
    if (document.getElementById('ttaAdminBtn')) return;
    const btn = document.createElement('button'); btn.id = 'ttaAdminBtn'; btn.className = 'pill'; btn.textContent = '⚙️ Admin';
    document.querySelector('.top-actions').prepend(btn);
    btn.onclick = async () => {
      open();
      say('Loading secure admin overview…');
      const [profiles, progress, quizzes] = await Promise.all([
        client.from('profiles').select('id, username, full_name, class_level, role, created_at').order('created_at', {ascending:false}).limit(100),
        client.from('learning_progress').select('id', {count:'exact', head:true}),
        client.from('quiz_attempts').select('id', {count:'exact', head:true})
      ]);
      if (profiles.error) return say('Admin access not available: ' + profiles.error.message, true);
      const rows = (profiles.data || []).map(p => `<div class="rowitem"><div><strong>${escapeHtml(p.full_name || p.username || 'Student')}</strong><small>Class ${p.class_level || '—'} · ${p.role} · ${new Date(p.created_at).toLocaleDateString()}</small></div></div>`).join('');
      say(`Admin overview · ${profiles.data.length} accounts · ${progress.count ?? 0} progress records · ${quizzes.count ?? 0} quiz attempts`);
      let box = document.getElementById('ttaAdminList');
      if (!box) { box = document.createElement('div'); box.id='ttaAdminList'; form.after(box); }
      box.innerHTML = `<h3>Student accounts</h3><div class="list">${rows || '<p>No accounts yet.</p>'}</div>`;
    };
  }
  function paintUser(user) {
    const button = document.getElementById('authOpenBtn');
    const avatar = document.getElementById('userAvatar');
    if (user) {
      button.textContent = 'My Account';
      avatar.textContent = (user.user_metadata?.full_name || user.email || 'S').slice(0,1).toUpperCase();
      logout.style.display = 'block';
      say('Signed in as ' + user.email);
    } else {
      button.textContent = 'Login / Sign up'; avatar.textContent = '👩🏻‍🏫'; logout.style.display = 'none';
    }
  }
  document.getElementById('authOpenBtn').addEventListener('click', async () => {
    open();
    if (!client) { say('Backend is not configured yet. Add your Supabase URL and anon key to supabase-config.js.', true); return; }
    const { data } = await client.auth.getUser();
    if (data.user) { paintUser(data.user); await loadProfile(data.user); }
  });
  document.getElementById('authCloseBtn').onclick = close;
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.getElementById('showLogin').onclick = () => setMode('login');
  document.getElementById('showSignup').onclick = () => setMode('signup');
  setMode('login');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!client) { say('Backend not connected. Follow SETUP-SUPABASE.md to configure your project.', true); return; }
    submit.disabled = true;
    try {
      let result;
      if (mode === 'signup') {
        result = await client.auth.signUp({
          email: emailField.value.trim(), password: passwordField.value,
          options: { data: { full_name: nameField.value.trim(), class_level: Number(classField.value) } }
        });
        if (result.error) throw result.error;
        say(result.data.session ? 'Account created! You are signed in.' : 'Account created. Check your email to confirm, then log in.');
        if (result.data.session && result.data.user) paintUser(result.data.user);
      } else {
        result = await client.auth.signInWithPassword({ email: emailField.value.trim(), password: passwordField.value });
        if (result.error) throw result.error;
        paintUser(result.data.user); say('Login successful. Welcome back!');
      }
    } catch (err) { say(err.message || 'Could not complete authentication.', true); }
    finally { submit.disabled = false; }
  });
  logout.addEventListener('click', async () => {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) say(error.message, true); else { paintUser(null); say('You are logged out.'); }
  });
  if (client) {
    client.auth.getSession().then(({ data }) => paintUser(data.session?.user || null));
    client.auth.onAuthStateChange((_event, session) => { paintUser(session?.user || null); if (session?.user) loadProfile(session.user); });
  }
  window.ttaSupabase = client;
})();
