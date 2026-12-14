/* English Job Master (EJM) - Supabase Backend, Auth, Cloud Sync, Leaderboard, Battle & Admin Integration */
(function(){
  const SUPABASE_URL = 'https://gjjbdbaoostkgsherxyp.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_MU-eVEMpK0fIBsVD58vzJg_bgBvFRO2';

  const sb = (window.supabase && typeof window.supabase.createClient === 'function')
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  window.ejmState = {
    sb,
    user: null,
    profile: null,
    isAdmin: false,
    online: navigator.onLine
  };

  window.addEventListener('online', () => { window.ejmState.online = true; });
  window.addEventListener('offline', () => { window.ejmState.online = false; });

  function getStatsSummary() {
    const t = ls.g('tstat', {});
    let n = 0, c = 0;
    for (const k in t) { n += t[k][1]; c += t[k][0]; }
    return {
      xp: ls.g('xp', 0),
      level: typeof LV === 'function' ? LV(ls.g('xp', 0)) : 1,
      streak_days: typeof streak === 'function' ? streak() : 0,
      last_active_date: typeof dkey === 'function' ? dkey() : new Date().toISOString().slice(0, 10),
      total_answered: n,
      total_correct: c
    };
  }

  async function ensureProfile(user, fallbackName) {
    if (!sb || !user) return null;
    const { data: existing } = await sb
      .from('profiles')
      .select('id, display_name, role, created_at')
      .eq('id', user.id)
      .maybeSingle();

    if (existing) {
      window.ejmState.profile = existing;
      window.ejmState.isAdmin = existing.role === 'admin';
      const localProf = ls.g('prof', {});
      if (!localProf.name && existing.display_name) {
        ls.s('prof', { ...localProf, name: existing.display_name });
      }
      return existing;
    }

    const name = (fallbackName || user.user_metadata?.display_name || ls.g('prof', {}).name || user.email?.split('@')[0] || 'Candidate').slice(0, 30);
    const { data: inserted } = await sb
      .from('profiles')
      .insert({ id: user.id, display_name: name, role: 'user' })
      .select('id, display_name, role, created_at')
      .maybeSingle();

    window.ejmState.profile = inserted || { id: user.id, display_name: name, role: 'user' };
    window.ejmState.isAdmin = window.ejmState.profile.role === 'admin';
    return window.ejmState.profile;
  }

  async function syncCloudStats() {
    if (!sb || !window.ejmState.user) return;
    const uid = window.ejmState.user.id;
    const st = getStatsSummary();

    await sb.from('user_stats').upsert({
      user_id: uid,
      ...st,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });

    const periods = ['daily', 'weekly', 'monthly', 'overall'];
    for (const period of periods) {
      await sb.from('leaderboard_entries').upsert({
        user_id: uid,
        period,
        score: st.xp,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,period' });
    }
  }

  async function pullCloudStatsOnLogin(uid) {
    if (!sb || !uid) return;
    const { data: cloudStats } = await sb
      .from('user_stats')
      .select('*')
      .eq('user_id', uid)
      .maybeSingle();

    if (cloudStats) {
      const localXp = ls.g('xp', 0);
      if (cloudStats.xp > localXp) {
        ls.s('xp', cloudStats.xp);
      }
    }
    await syncCloudStats();
  }

  async function initAuth() {
    if (!sb) return;
    const { data } = await sb.auth.getSession();
    const user = data?.session?.user || null;
    window.ejmState.user = user;
    if (user) {
      await ensureProfile(user);
      await pullCloudStatsOnLogin(user.id);
    }

    sb.auth.onAuthStateChange(async (_event, session) => {
      const u = session?.user || null;
      window.ejmState.user = u;
      if (u) {
        await ensureProfile(u);
        await pullCloudStatsOnLogin(u.id);
      } else {
        window.ejmState.profile = null;
        window.ejmState.isAdmin = false;
      }
      if (typeof refresh === 'function' && !st) refresh();
    });
  }

  // Load any extra cloud questions into ALL if available
  async function loadCloudQuestions() {
    if (!sb) return;
    try {
      const { data: exams } = await sb.from('exams').select('id, name, sort_order').order('sort_order', { ascending: true });
      const { data: qs } = await sb.from('questions').select('*').order('q_order', { ascending: true });
      if (Array.isArray(qs) && qs.length > 0 && Array.isArray(window.ALL)) {
        const examMap = new Map((exams || []).map(e => [e.id, e.name]));
        const existingIds = new Set(window.ALL.map(x => x.id));
        let added = 0;
        qs.forEach(row => {
          const cid = 'cloud|' + row.id;
          if (!existingIds.has(cid)) {
            window.ALL.push({
              id: cid,
              cloudId: row.id,
              exam: examMap.get(row.exam_id) || 'Cloud Bank',
              t: row.topic || 'General',
              q: row.question,
              o: [row.option_a, row.option_b, row.option_c, row.option_d],
              a: Number(row.correct_index || 0),
              e: row.explanation || ''
            });
            if (Array.isArray(window.EX) && !window.EX.includes(examMap.get(row.exam_id) || 'Cloud Bank')) {
              window.EX.push(examMap.get(row.exam_id) || 'Cloud Bank');
            }
            if (Array.isArray(window.TP) && row.topic && !window.TP.includes(row.topic)) {
              window.TP.push(row.topic);
              window.TP.sort();
            }
            added++;
          }
        });
        if (added > 0 && typeof refresh === 'function' && !st) refresh();
      }
    } catch (e) {
      console.warn('Cloud questions sync skipped:', e);
    }
  }

  // Wrap record & finish to auto-sync XP & Leaderboard when logged in
  if (typeof window.record === 'function') {
    const origRecord = window.record;
    window.record = (q, a) => {
      origRecord(q, a);
      if (window.ejmState.user) {
        syncCloudStats().catch(() => {});
      }
    };
  }

  if (typeof window.finish === 'function') {
    const origFinish = window.finish;
    window.finish = () => {
      origFinish();
      if (window.ejmState.user) {
        syncCloudStats().catch(() => {});
      }
    };
  }

  // Auth Actions
  window.ejmLogin = async function() {
    if (!sb) return toast('Supabase সংযোগ পাওয়া যায়নি।');
    const email = (document.getElementById('auth-email')?.value || '').trim();
    const pass = (document.getElementById('auth-pass')?.value || '').trim();
    if (!email || !pass) return toast('ইমেইল এবং পাসওয়ার্ড দিন।');
    toast('⏳ লগইন হচ্ছে...');
    const { data, error } = await sb.auth.signInWithPassword({ email, password: pass });
    if (error) return toast('❌ লগইন ব্যর্থ: ' + error.message);
    await ensureProfile(data.user);
    await pullCloudStatsOnLogin(data.user.id);
    toast('✅ সফলভাবে লগইন হয়েছে!');
    closeModal();
    if (typeof refresh === 'function') refresh();
  };

  window.ejmSignup = async function() {
    if (!sb) return toast('Supabase সংযোগ পাওয়া যায়নি।');
    const name = (document.getElementById('auth-name')?.value || '').trim() || 'Candidate';
    const email = (document.getElementById('auth-email')?.value || '').trim();
    const pass = (document.getElementById('auth-pass')?.value || '').trim();
    if (!email || pass.length < 6) return toast('সঠিক ইমেইল ও কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন।');
    toast('⏳ অ্যাকাউন্ট তৈরি হচ্ছে...');
    const { data, error } = await sb.auth.signUp({
      email,
      password: pass,
      options: { data: { display_name: name } }
    });
    if (error) return toast('❌ সাইনআপ ব্যর্থ: ' + error.message);
    if (data?.user) {
      ls.s('prof', { ...ls.g('prof', {}), name });
      await ensureProfile(data.user, name);
      await syncCloudStats();
    }
    toast('✅ অ্যাকাউন্ট তৈরি হয়েছে! ইমেইল ভেরিফিকেশন চাইলে ইনবক্স দেখুন।');
    closeModal();
    if (typeof refresh === 'function') refresh();
  };

  window.ejmLogout = async function() {
    if (!sb) return;
    await sb.auth.signOut();
    window.ejmState.user = null;
    window.ejmState.profile = null;
    window.ejmState.isAdmin = false;
    toast('👋 লগআউট সম্পন্ন হয়েছে (এখন গেস্ট মোডে আছেন)');
    closeModal();
    if (typeof refresh === 'function') refresh();
  };

  // Override Profile Sheet with Guest + Optional Cloud Login + Admin Access
  window.profileSheet = function() {
    const p = prof(), g = p.goal || 20;
    const u = window.ejmState.user;
    const isAdmin = window.ejmState.isAdmin;

    const authBlock = u
      ? `<div class="cloud-box ok">
          <div class="row"><b>☁️ ক্লাউড অ্যাকাউন্ট সক্রিয়</b>${isAdmin ? '<span class="tag-pill" style="background:#0B1F4B;color:#F2B705">ADMIN</span>' : ''}</div>
          <small>${esc(u.email)}</small>
          <div class="modal-actions" style="justify-content:space-between;margin-top:8px">
            <button class="btn ghost" onclick="ejmManualSync()">🔄 এখনই সিঙ্ক</button>
            ${isAdmin ? '<button class="btn" onclick="openAdminSheet()">🛡️ অ্যাডমিন প্যানেল</button>' : ''}
            <button class="btn danger-ghost" onclick="ejmLogout()">🚪 লগআউট</button>
          </div>
        </div>`
      : `<div class="cloud-box">
          <b>☁️ Optional Cloud Account (ফ্রি)</b>
          <p style="margin:4px 0 8px;font-size:13px">গেস্ট মোডে অনুশীলন চলছে। National Leaderboard, Friends Challenge ও Cloud Sync চালু করতে লগইন বা সাইনআপ করুন:</p>
          <input id="auth-name" class="fi" placeholder="আপনার নাম (নতুন অ্যাকাউন্টের জন্য)" value="${esc(p.name || '')}">
          <input id="auth-email" class="fi" type="email" placeholder="ইমেইল ঠিকানা">
          <input id="auth-pass" class="fi" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)">
          <div class="modal-actions" style="justify-content:space-between">
            <button class="btn ghost" onclick="ejmSignup()">✨ নতুন অ্যাকাউন্ট</button>
            <button class="btn" onclick="ejmLogin()">🔐 লগইন করুন</button>
          </div>
        </div>`;

    sheet('👤 আমার প্রোফাইল', `
      ${authBlock}
      <div style="margin-top:10px">
        <input id="pn" class="fi" placeholder="প্রোফাইল নাম (ঐচ্ছিক)" value="${esc(p.name || '')}">
        <select id="pg" class="fi">${[10,20,30,50].map(v => `<option value="${v}" ${g==v?'selected':''}>দৈনিক লক্ষ্য: ${v}টি প্রশ্ন</option>`).join('')}</select>
        <select id="pe" class="fi">${['BCS','Primary','NTRCA','Bank'].map(v => `<option ${p.exam==v?'selected':''}>${v}</option>`).join('')}</select>
        <button class="cont" onclick="profSave()">💾 প্রোফাইল সেভ করুন</button>
      </div>
      <div class="modal-actions" style="justify-content:space-between">
        <button class="btn ghost" onclick="bkCopy()">📋 লোকাল ব্যাকআপ</button>
        <button class="btn ghost" onclick="bkRestore()">♻️ ব্যাকআপ ফেরত</button>
      </div>
    `);
  };

  window.ejmManualSync = async function() {
    if (!window.ejmState.user) return toast('আগে লগইন করুন।');
    toast('⏳ ক্লাউডে সিঙ্ক হচ্ছে...');
    await syncCloudStats();
    toast('✅ আপনার XP, লেভেল ও লিডারবোর্ড সিঙ্ক হয়েছে!');
  };

  // National & Friends Leaderboard Sheet
  window.leaderboardSheet = async function(tab = 'national') {
    sheet('🏆 লিডারবোর্ড', `<div id="lb-body"><p style="text-align:center">⏳ লোড হচ্ছে...</p></div>`);
    const box = document.getElementById('lb-body');
    if (!sb || !box) return;

    const u = window.ejmState.user;
    if (tab === 'friends') {
      if (!u) {
        box.innerHTML = `<div class="cloud-box"><b>🔒 Friends Leaderboard</b><p>বন্ধুদের সাথে প্রতিযোগিতা করতে ফ্রি অ্যাকাউন্টে লগইন করুন।</p><button class="cont" onclick="profileSheet()">🔐 লগইন / সাইনআপ</button></div>`;
        return;
      }
      const { data: frs } = await sb
        .from('friendships')
        .select('requester_id, addressee_id, status')
        .or(`requester_id.eq.${u.id},addressee_id.eq.${u.id}`);

      const friendIds = new Set([u.id]);
      (frs || []).forEach(f => {
        if (f.status === 'accepted' || f.requester_id === u.id) {
          friendIds.add(f.requester_id);
          friendIds.add(f.addressee_id);
        }
      });

      const { data: entries } = await sb
        .from('leaderboard_entries')
        .select('user_id, score')
        .eq('period', 'overall')
        .in('user_id', [...friendIds])
        .order('score', { ascending: false })
        .limit(30);

      const { data: profs } = await sb.from('profiles').select('id, display_name').in('id', [...friendIds]);
      const nameMap = new Map((profs || []).map(p => [p.id, p.display_name || 'Candidate']));

      box.innerHTML = `
        <div class="seg"><button onclick="leaderboardSheet('national')">🇧🇩 National</button><button class="on" onclick="leaderboardSheet('friends')">👥 Friends</button></div>
        <div class="cloud-box" style="margin:8px 0">
          <small>আপনার Friend ID (বন্ধুকে শেয়ার করুন):</small>
          <div class="row" style="gap:6px;margin-top:4px"><input class="fi" style="margin:0;font-size:12px" readonly value="${u.id}"><button class="btn ghost" onclick="navigator.clipboard?.writeText('${u.id}');toast('📋 ID কপি হয়েছে!')">কপি</button></div>
          <div class="row" style="gap:6px;margin-top:6px"><input id="add-fid" class="fi" style="margin:0" placeholder="বন্ধুর User ID পেস্ট করুন"><button class="btn" onclick="ejmAddFriend()">➕ যোগ</button></div>
        </div>
        ${(entries && entries.length) ? entries.map((e, idx) => `
          <div class="notif-item row ${e.user_id === u.id ? 'me-row' : ''}">
            <span><b>#${idx + 1}</b> ${esc(nameMap.get(e.user_id) || 'Candidate')} ${e.user_id === u.id ? '(আপনি)' : ''}</span>
            <b style="color:#F2B705;background:#0B1F4B;padding:2px 9px;border-radius:99px">${e.score} XP</b>
          </div>`).join('') : '<p style="text-align:center;color:var(--mu)">এখনো কোনো বন্ধু যুক্ত হয়নি।</p>'}`;
      return;
    }

    // National Leaderboard
    const { data: entries } = await sb
      .from('leaderboard_entries')
      .select('user_id, score')
      .eq('period', 'overall')
      .order('score', { ascending: false })
      .limit(50);

    const ids = (entries || []).map(e => e.user_id);
    const { data: profs } = ids.length ? await sb.from('profiles').select('id, display_name').in('id', ids) : { data: [] };
    const nameMap = new Map((profs || []).map(p => [p.id, p.display_name || 'Candidate']));

    box.innerHTML = `
      <div class="seg"><button class="on" onclick="leaderboardSheet('national')">🇧🇩 National</button><button onclick="leaderboardSheet('friends')">👥 Friends</button></div>
      ${!u ? '<p style="font-size:13px;color:var(--mu)">💡 আপনার নাম National Leaderboard-এ দেখাতে প্রোফাইল থেকে ফ্রি লগইন করুন।</p>' : ''}
      ${(entries && entries.length) ? entries.map((e, idx) => `
        <div class="notif-item row ${u && e.user_id === u.id ? 'me-row' : ''}">
          <span><b>${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '#' + (idx + 1)}</b> ${esc(nameMap.get(e.user_id) || 'Candidate')} ${u && e.user_id === u.id ? '(আপনি)' : ''}</span>
          <b style="color:#F2B705;background:#0B1F4B;padding:2px 9px;border-radius:99px">${e.score} XP</b>
        </div>`).join('') : '<p style="text-align:center;color:var(--mu)">লিডারবোর্ডে এখনো কোনো স্কোর জমা হয়নি। প্রথম স্কোরার হোন!</p>'}`;
  };

  window.ejmAddFriend = async function() {
    const u = window.ejmState.user;
    if (!sb || !u) return toast('আগে লগইন করুন।');
    const fid = (document.getElementById('add-fid')?.value || '').trim();
    if (!fid || fid === u.id) return toast('সঠিক বন্ধুর User ID দিন।');
    const { error } = await sb.from('friendships').insert({
      requester_id: u.id,
      addressee_id: fid,
      status: 'accepted'
    });
    if (error) return toast('❌ বন্ধু যোগ করা যায়নি: ' + error.message);
    toast('✅ বন্ধু যুক্ত হয়েছে!');
    leaderboardSheet('friends');
  };

  // 1v1 Battle Arena Sheet
  window.battleSheet = async function() {
    const u = window.ejmState.user;
    if (!u) {
      sheet('⚔️ EJM Battle Arena', `<div class="cloud-box"><b>🔒 1 vs 1 Quiz Battle</b><p>অন্য প্রার্থীদের সাথে রিয়েল-টাইম কুইজ ব্যাটল খেলতে ফ্রি অ্যাকাউন্টে লগইন করুন।</p><button class="cont" onclick="profileSheet()">🔐 লগইন / সাইনআপ</button></div>`);
      return;
    }
    sheet('⚔️ EJM Battle Arena', `<div id="bt-body"><p style="text-align:center">⏳ ব্যাটল রুম লোড হচ্ছে...</p></div>`);
    const box = document.getElementById('bt-body');
    const { data: openBattles } = await sb
      .from('battles')
      .select('id, challenger_id, challenger_score, status, created_at')
      .eq('status', 'open')
      .order('created_at', { ascending: false })
      .limit(10);

    box.innerHTML = `
      <p>১০টি প্রশ্নের দ্রুত চ্যালেঞ্জ! নতুন ব্যাটল তৈরি করুন অথবা চলমান চ্যালেঞ্জে যোগ দিন:</p>
      <button class="cont" onclick="startEjmBattle(null)">⚔️ নতুন 1v1 ব্যাটল তৈরি করুন (১০ প্রশ্ন)</button>
      <h4 style="margin:12px 0 6px">🔥 ওপেন চ্যালেঞ্জসমূহ</h4>
      ${(openBattles && openBattles.length) ? openBattles.map(b => `
        <div class="notif-item row">
          <span>চ্যালেঞ্জ #${b.id} • স্কোর: <b>${b.challenger_score}/10</b></span>
          ${b.challenger_id === u.id
            ? '<small>আপনার চ্যালেঞ্জ</small>'
            : `<button class="btn" onclick="startEjmBattle(${b.id}, ${b.challenger_score})">গ্রহণ করুন</button>`}
        </div>`).join('') : '<p style="color:var(--mu);font-size:13.5px">বর্তমানে কোনো ওপেন চ্যালেঞ্জ নেই। আপনিই প্রথম চ্যালেঞ্জ তৈরি করুন!</p>'}`;
  };

  window.startEjmBattle = function(battleId, targetScore = null) {
    closeModal();
    const pool = [...ALL].sort(() => Math.random() - 0.5).slice(0, 10);
    launchSession(pool, battleId ? `⚔️ 1v1 Battle #${battleId}` : '⚔️ নতুন 1v1 Battle', 'e');
    const origFin = window.finish;
    window.finish = async function() {
      origFin();
      window.finish = origFin;
      const c = st.p.filter(q => st.ans[q.id] == q.a).length;
      const u = window.ejmState.user;
      if (sb && u) {
        if (!battleId) {
          await sb.from('battles').insert({
            challenger_id: u.id,
            status: 'open',
            challenger_score: c
          });
          toast(`⚔️ আপনার ব্যাটল চ্যালেঞ্জ (${c}/10) প্রকাশিত হয়েছে!`);
        } else {
          await sb.from('battles').update({
            opponent_id: u.id,
            opponent_score: c,
            status: 'completed'
          }).eq('id', battleId);
          const msg = c > targetScore ? `🏆 আপনি জিতেছেন! (${c} vs ${targetScore})` : c === targetScore ? `🤝 ড্র হয়েছে! (${c} vs ${targetScore})` : `😅 প্রতিপক্ষ জিতেছে (${c} vs ${targetScore})`;
          toast(msg);
        }
      }
    };
  };

  // Admin Dashboard Sheet (Only for role === 'admin')
  window.openAdminSheet = async function() {
    if (!window.ejmState.isAdmin) return toast('⛔ শুধুমাত্র অ্যাডমিনের জন্য সংরক্ষিত।');
    const { data: exams } = await sb.from('exams').select('id, name').order('sort_order', { ascending: true });
    sheet('🛡️ EJM Admin Dashboard', `
      <p>নতুন প্রশ্ন সরাসরি Supabase ডাটাবেসে যুক্ত করুন (অ্যাপ আপডেট ছাড়াই লাইভ হবে):</p>
      <select id="adm-exam" class="fi">
        ${(exams && exams.length) ? exams.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('') : '<option value="">আগে exams টেবিলে ক্যাটাগরি যোগ করুন</option>'}
      </select>
      <input id="adm-topic" class="fi" placeholder="টপিক (যেমন: Preposition, Vocabulary, BCS)">
      <textarea id="adm-q" class="fi" rows="2" placeholder="প্রশ্ন লিখুন..."></textarea>
      <input id="adm-oa" class="fi" placeholder="Option A">
      <input id="adm-ob" class="fi" placeholder="Option B">
      <input id="adm-oc" class="fi" placeholder="Option C">
      <input id="adm-od" class="fi" placeholder="Option D">
      <select id="adm-ans" class="fi">
        <option value="0">সঠিক উত্তর: A</option>
        <option value="1">সঠিক উত্তর: B</option>
        <option value="2">সঠিক উত্তর: C</option>
        <option value="3">সঠিক উত্তর: D</option>
      </select>
      <textarea id="adm-exp" class="fi" rows="2" placeholder="সহজ বাংলা ব্যাখ্যা লিখুন..."></textarea>
      <button class="cont" onclick="admPublishQuestion()">🚀 প্রশ্ন পাবলিশ করুন</button>
    `);
  };

  window.admPublishQuestion = async function() {
    if (!window.ejmState.isAdmin || !sb) return;
    const exam_id = Number(document.getElementById('adm-exam')?.value || 0);
    const topic = (document.getElementById('adm-topic')?.value || '').trim() || 'General';
    const question = (document.getElementById('adm-q')?.value || '').trim();
    const option_a = (document.getElementById('adm-oa')?.value || '').trim();
    const option_b = (document.getElementById('adm-ob')?.value || '').trim();
    const option_c = (document.getElementById('adm-oc')?.value || '').trim();
    const option_d = (document.getElementById('adm-od')?.value || '').trim();
    const correct_index = Number(document.getElementById('adm-ans')?.value || 0);
    const explanation = (document.getElementById('adm-exp')?.value || '').trim();

    if (!exam_id || !question || !option_a || !option_b || !option_c || !option_d) {
      return toast('⚠️ পরীক্ষা, প্রশ্ন এবং ৪টি অপশন পূরণ করা আবশ্যক।');
    }

    const { error } = await sb.from('questions').insert({
      exam_id,
      q_order: Date.now() % 100000,
      topic,
      question,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_index,
      explanation
    });

    if (error) return toast('❌ প্রকাশ ব্যর্থ: ' + error.message);
    toast('✅ নতুন প্রশ্ন সফলভাবে ডাটাবেসে পাবলিশ হয়েছে!');
    await loadCloudQuestions();
    closeModal();
  };

  // Update Bottom Nav to match Blueprint (Home, Practice, Battle, Rank, Profile)
  const bnav = document.querySelector('.bnav');
  if (bnav) {
    bnav.innerHTML = `
      <button onclick="navGo('h')">🏠<span>Home</span></button>
      <button onclick="navGo('p')">📖<span>Practice</span></button>
      <button onclick="battleSheet()">⚔️<span>Battle</span></button>
      <button onclick="leaderboardSheet('national')">🏆<span>Rank</span></button>
      <button onclick="profileSheet()">👤<span>Profile</span></button>
    `;
  }

  // Also allow clicking Achievements from Home / Profile easily
  initAuth();
  loadCloudQuestions();
})();
