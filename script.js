(function(){
  'use strict';
  /* Same key as the earlier version, so saved ticks and notes carry over. */
  var KEY = 'facilitator-kit-privacy-disclosure-ethics-v1';
  var $ = function(s){ return document.querySelector(s); };
  var $$ = function(s){ return [].slice.call(document.querySelectorAll(s)); };
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function ic(n){ return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'; }

  var data = {};
  try{ data = JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ data = {}; }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(data)); }catch(e){} }

  /* ---------- Run sheet content ---------- */
  var BLOCKS = [
    { t:'0:00 to 0:05', n:'Welcome', asset:'No page needed', talk:5, doo:0,
      say:'Today is about protecting people’s data. Every document we use is a made-up practice copy. Please do not open or type any real document today.',
      guide:'Check that no learner has brought real documents. Show where the institute’s AI-use rule is kept.',
      act:'Listen. Put away any real documents.', ev:'None', rec:'A learner has a real document out: ask them to put it away. Do not look at it.' },
    { t:'0:05 to 0:50', n:'Reading: Privacy, Disclosure and Ethics', asset:'Reading page', talk:8, doo:37,
      say:'Some data must never go into an AI tool: ID numbers, bank and health details, marks, customer and employer records. Masking means removing it, not covering it.',
      guide:'Show a black box drawn over a name in an editable file. Then move the box, or copy the text, so the name appears. Keep it under 8 minutes.',
      act:'Read the parts, sort the example data, then do the “Try this” box.',
      ev:'“Try this” note.',
      rec:'No device: printed reading. Low confidence: read in pairs, one reads aloud.' },
    { t:'0:50 to 1:20', n:'Data-safety card', asset:'Card page', talk:5, doo:25,
      say:'Your card has three lists: never enter, mask first, and safe to use. When in doubt, it goes on the “never enter” list.',
      guide:'Walk around. Check that ID numbers, health details and marks are on “never enter”, not “mask first”.',
      act:'Fill the three lists for your own lane, and the steps you follow before using any AI tool.',
      ev:'Both sides of the card filled.',
      rec:'Learner unsure about a detail: put it on “never enter” and ask the facilitator.' },
    { brk:true, t:'1:20 to 1:30', n:'Break', talk:0, doo:0 },
    { t:'1:30 to 3:00', n:'Lab 1: Stop unsafe data and mask a document', asset:'Lab 1 page', talk:5, doo:85,
      say:'Mask the practice copy, save a new copy, then test it. Search for each hidden word. Copy and paste the area. If you can find it, it is not masked.',
      guide:'Show the full cycle once: delete, label, save as new PDF, search, check the file name and details. Then let pairs work.',
      act:'Decide what to mask, mask it, save a new copy, test it, and record the test. Then the second document.',
      ev:'Masked copies and test notes.',
      rec:'AI tool suggests a masking that fails: follow “When the AI is wrong”. Fast finisher: second-lane document.' },
    { brk:true, t:'3:00 to 3:10', n:'Break', talk:0, doo:0 },
    { t:'3:10 to 3:55', n:'Lab 2: Write an honest AI-use disclosure', asset:'Lab 2 page', talk:5, doo:40,
      say:'A disclosure says where AI helped, what sources you gave it, what you changed, and that you are still responsible. Our institute’s rule decides the form.',
      guide:'Show your own disclosure next to the rule. Point out: a disclosure does not make a banned use allowed.',
      act:'Write a disclosure for a practice task, check it against the rule, and download it.',
      ev:'Downloaded disclosure.',
      rec:'No institute rule yet: use the template on the page and mark it “Rule to be confirmed”.' },
    { t:'3:55 to 4:25', n:'Practice bot', asset:'Practice bot page', talk:2, doo:28,
      say:'If you get one wrong, you get a hint and a new example. Do not ask your neighbour for the answer.',
      guide:'If someone is stuck on the same skill twice, point them to the matching part of the reading.',
      act:'Work through the skills and any retries.',
      ev:'Finish screen showing all skills done.',
      rec:'No devices: read two bot examples aloud and let the class vote with fingers, then discuss.' },
    { t:'4:25 to 4:40', n:'Peer exchange', asset:'Peer exchange page', talk:1, doo:14,
      say:'Test your partner’s masked copy. Feedback only. The owner makes any change.',
      guide:'Pair people from different lanes if possible.',
      act:'Test a partner’s masking and read their disclosure. Give one strength, one risk and one change.',
      ev:'Pair record.',
      rec:'Odd number: one group of three, A reviews B, B reviews C, C reviews A.' },
    { t:'4:40 to 4:55', n:'My privacy and disclosure commitments', asset:'Commitments page or paper', talk:2, doo:13,
      say:'Write the commitments you will keep when no one is checking, and what you will say if someone asks you to break them.',
      guide:'Ask two volunteers to read one commitment and their reply to pressure. Do not force anyone to share.',
      act:'Write three commitments and one sentence for saying no politely.',
      ev:'Commitments written.',
      rec:'Learner unsure what to write: use the sentence starters on the page.' },
    { t:'4:55 to 5:00', n:'Close', asset:'No page needed', talk:5, doo:0,
      say:'Remember three things: never enter, mask properly and test it, and say honestly where AI helped. Take the Section Check before the next session: 70 percent to pass, unlimited tries.',
      guide:'Mention the Resources page. Collect any questions you must check.',
      act:'Listen.', ev:'All evidence collected.', rec:'Running late: keep the three-point summary, skip questions.' }
  ];


  /* Icon and colour for each run-sheet entry, in order */
  var LOOK = [['hand','blue'],['book','violet'],['shield','red'],['cup','break'],['mask','violet'],['cup','break'],['chat','amber'],['bot','teal'],['swap','pink'],['heart','green'],['flag','blue']];

  var tbar = $('#tbar'), btabs = $('#btabs'), blocks = $('#blocks'), work = [];
  BLOCKS.forEach(function(b,i){
    var mins = b.brk ? 10 : b.talk + b.doo, look = LOOK[i];
    var seg = document.createElement('span');
    seg.style.flex = mins+' 1 0'; seg.title = b.t+' · '+b.n;
    seg.className = b.brk ? 'brk' : 'c-'+look[1];
    tbar.appendChild(seg);
    var p = document.createElement('div');
    if(b.brk){
      p.className = 'call c-blue brkline'; p.innerHTML = ic('cup')+'<span>'+b.t+' · Break · 10 min</span>';
      p.hidden = true; blocks.appendChild(p); return;
    }
    var n = work.length, tp = Math.round(b.talk/mins*100);
    p.className = 'block c-'+look[1]; p.id = 'blk'+n; p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby','bt'+n);
    p.innerHTML =
      '<div class="bh"><span class="ri">'+ic(look[0])+'</span><h3>'+esc(b.n)+'</h3>'+
        '<p><span>'+b.t+'</span><span>'+mins+' min</span><span>'+esc(b.asset)+'</span></p></div>'+
      '<div class="split" aria-hidden="true">'+(b.talk?'<i style="flex:'+tp+'"></i>':'')+(b.doo?'<i style="flex:'+(100-tp)+(b.talk?'':';background:var(--green)')+'"></i>':'')+'</div>'+
      '<div class="splitkey"><span>You talk about '+b.talk+' min</span><span>Learners work for about '+b.doo+' min</span></div>'+
      '<p class="say">'+esc(b.say)+'</p><p class="guide">'+esc(b.guide)+'</p>'+
      '<div class="bgrid"><div class="c-green"><b>'+ic('pencil')+'Learners do</b><p>'+esc(b.act)+'</p></div>'+
        '<div class="c-blue"><b>'+ic('box')+'Evidence</b><p>'+esc(b.ev)+'</p></div>'+
        '<div class="c-red"><b>'+ic('alert')+'If it goes wrong</b><p>'+esc(b.rec)+'</p></div></div>'+
      '<div class="bfoot"><label><input type="checkbox" data-k="b'+i+'"> Block done</label></div>';
    blocks.appendChild(p);
    var t = document.createElement('button');
    t.type = 'button'; t.id = 'bt'+n; t.className = 'c-'+look[1]; t.title = b.n;
    t.setAttribute('role','tab'); t.setAttribute('aria-controls','blk'+n); t.setAttribute('aria-label', b.t+', '+b.n);
    t.innerHTML = ic(look[0]);
    btabs.appendChild(t);
    t.addEventListener('click', function(){ showBlock(n); });
    seg.addEventListener('click', function(){ showBlock(n); });
    work.push({ i:i, seg:seg, tab:t, panel:p, name:b.n });
  });
  work.forEach(function(w,n){
    if(n === work.length-1) return;
    var nb = document.createElement('button');
    nb.type = 'button'; nb.className = 'btn sm bnext';
    nb.innerHTML = 'Next block: '+esc(work[n+1].name)+ic('arrow');
    nb.addEventListener('click', function(){ showBlock(n+1, true); btabs.scrollIntoView({block:'center'}); });
    w.panel.querySelector('.bfoot').appendChild(nb);
  });
  function showBlock(n, focus){
    work.forEach(function(w,j){
      var on = j===n;
      w.panel.classList.toggle('on', on); w.seg.classList.toggle('on', on);
      w.tab.setAttribute('aria-selected', on); w.tab.tabIndex = on ? 0 : -1;
    });
    if(focus) work[n].tab.focus({preventScroll:true});
  }
  btabs.addEventListener('keydown', function(e){
    var c = work.findIndex(function(w){ return w.tab.tabIndex===0; }), L = work.length, n = null;
    if(e.key==='ArrowRight') n=(c+1)%L;
    if(e.key==='ArrowLeft') n=(c-1+L)%L;
    if(e.key==='Home') n=0; if(e.key==='End') n=L-1;
    if(n!==null){ e.preventDefault(); showBlock(n, true); }
  });
  showBlock(0);

  /* ---------- Q&A content ---------- */
  var QA = [
    { c:'Concept', q:'If I mask the name, is the document safe to put into any AI tool?',
      a:'Not always.', w:'Other details can still identify someone, and some documents are confidential as a whole.', n:'Check the rule first. If it is not allowed, masking does not change that.' },
    { c:'Concept', q:'Why is a black box over the text not enough?',
      a:'Because the text is often still underneath.', w:'It can be copied, searched or uncovered by moving the box.', n:'Delete the text, save a new copy, then search for it to test.' },
    { c:'Concept', q:'What is a disclosure?',
      a:'A short, honest note about how AI helped.', w:'It shows where AI helped, what you gave it, what you changed, and that you are responsible.', n:'Use the disclosure template from Lab 2, in the form our rule asks for.' },
    { c:'Concept', q:'If I disclose that I used AI, is it always allowed?',
      a:'No.', w:'Disclosure is honesty about what you did. It does not make a banned use allowed.', n:'Check whether AI is allowed for that task first.', flag:true },
    { c:'Concept', q:'Is it okay to use a friend’s data if they say yes?',
      a:'Not in this class.', w:'We only use made-up practice copies, so no one’s data is at risk.', n:'Use the practice documents provided.' },
    { c:'Access', q:'The AI tool is not working today.',
      a:'Carry on without it.', w:'Masking and disclosure do not need AI.', n:'Mask the practice copy by hand and mark the AI step “not available”.' },
    { c:'Access', q:'I cannot save the file as PDF on this device.',
      a:'Tell me, and we will use another way.', w:'Some devices do not have the option.', n:'Use the print-to-PDF option, a printed copy, or swap devices with a partner.' },
    { c:'Access', q:'Which AI tool should I use? Can I use my own app?',
      a:'Use only the tool your institute has approved for this class.', w:'Other tools may store what you type in ways we have not checked.', n:'If it is not on the approved list, do not use it for class work.', flag:true },
    { c:'Privacy', q:'I already pasted a real phone number or Aadhaar number into the tool. What now?',
      a:'Stop using that chat now and tell me straight away.', w:'We report mistakes like this. We do not hide them.', n:'The facilitator writes down what happened and tells the escalation contact the same day.', flag:true },
    { c:'Privacy', q:'Can I use my own marksheet or bank statement to practise?',
      a:'No.', w:'Your own data needs protection too, and practice should never risk it.', n:'Use the practice copies provided.' },
    { c:'Privacy', q:'Is the last four digits of a number safe to show?',
      a:'Only if your institute’s rule says so.', w:'Rules differ, and a partial number together with a name can still identify someone.', n:'If unsure, hide the whole number.', flag:true },
    { c:'Privacy', q:'Someone used my photo or data without asking. What should I do?',
      a:'I am sorry that happened. It is not your fault.', w:'You deserve proper help, not a guess from me.', n:'Let us speak privately after the session, and I will connect you with the right person.', flag:true },
    { c:'Accuracy', q:'The AI tool said my masked file is safe. Is it?',
      a:'Test it yourself.', w:'The tool cannot always see what is under the surface of a file.', n:'Search for each hidden word and copy and paste the area.' },
    { c:'Accuracy', q:'The AI tool quoted a privacy law. Is it right?',
      a:'Do not rely on it until you check.', w:'Tools can quote laws or sections that are wrong or do not exist.', n:'Check the official source or ask the authorised person. Use our institute’s rule for class work.' },
    { c:'Accuracy', q:'The AI wrote my disclosure note. Can I use it as it is?',
      a:'Only after you check every line is true.', w:'It may say more or less than what really happened.', n:'Compare it with what you did, and correct it.' },
    { c:'Language', q:'Can I write my disclosure in my own language?',
      a:'Yes, if your institute accepts that language.', w:'What matters is that it is honest and complete.', n:'Keep words like AI tool, source and masked in English if that is easier.', flag:true },
    { c:'Language', q:'I do not understand the word “confidential”.',
      a:'It means information that must be kept private.', w:'Only the people allowed to see it should see it.', n:'Check the word list on the reading page. Ask me if any other word is unclear.' },
    { c:'Assessment', q:'Can I use AI to answer the Section Check?',
      a:'No. The check shows what you understand yourself.', w:'This section is about using AI honestly.', n:'Use the explanations shown after each wrong answer to learn.' },
    { c:'Assessment', q:'Does this section count?',
      a:'Element 5 is non-compensatory.', w:'That means it must be passed on its own. Marks in other parts cannot make up for it.', n:'Ask how your institute records the Section Check.', flag:true },
    { c:'Assessment', q:'Will the checkpoint use these same practice documents?',
      a:'No.', w:'The checkpoint uses new documents you have not seen.', n:'Practise the method: decide, mask, save, test, disclose.' },
    { c:'Escalation', q:'My employer or college asked me to put customer or student records into an AI tool. Should I?',
      a:'Not until the person responsible confirms it is allowed.', w:'Real records need permission and protection.', n:'Ask your supervisor or the data owner for the written rule first. Tell me if you feel pressured.', flag:true },
    { c:'Escalation', q:'(Any question you cannot answer)',
      a:'“I am not sure about that. I will check and tell you by the end of today’s session.”', w:'A wrong guess about privacy rules or the law can cause real harm.', n:'Write the question down and ask your escalation contact. Go back to the learner with the answer.' }
  ];
  var CLUSTERS = {
    All:['list','blue'], Concept:['bulb','violet'], Access:['wifi','teal'], Privacy:['lock','red'], Accuracy:['search','blue'],
    Language:['chat','pink'], Assessment:['check','green'], Escalation:['flag','amber']
  };
  var cur = 'All', qaList = $('#qaList'), chips = $('#qchips'), search = $('#qsearch');
  $('#statQ').textContent = QA.length;
  QA.forEach(function(x){
    var d = document.createElement('details'), k = CLUSTERS[x.c];
    d.className = 'qa c-'+k[1]; d.dataset.c = x.c;
    d.dataset.text = (x.q+' '+x.a+' '+x.w+' '+x.n).toLowerCase();
    d.innerHTML = '<summary>'+ic(k[0])+'<span>'+esc(x.q)+'</span></summary>'+
      '<div class="qbody"><p><b>Answer</b>'+esc(x.a)+'</p><p><b>Why</b>'+esc(x.w)+'</p><p><b>Next</b>'+esc(x.n)+'</p>'+
      (x.flag ? '<div class="flag">'+ic('alert')+'Confirm with your institute before class</div>' : '')+'</div>';
    qaList.appendChild(d);
  });
  Object.keys(CLUSTERS).forEach(function(c){
    var b = document.createElement('button'), n = c==='All' ? QA.length : QA.filter(function(x){return x.c===c;}).length;
    b.type = 'button'; b.className = 'c-'+CLUSTERS[c][1]; b.textContent = c+' '+n; b.setAttribute('aria-pressed', c===cur);
    b.addEventListener('click', function(){
      cur = c; [].forEach.call(chips.children, function(x){ x.setAttribute('aria-pressed', x===b); }); filter();
    });
    chips.appendChild(b);
  });
  function filter(){
    var s = search.value.trim().toLowerCase(), n = 0;
    $$('.qa').forEach(function(d){
      var ok = (cur==='All' || d.dataset.c===cur) && (!s || d.dataset.text.indexOf(s)>-1);
      d.hidden = !ok; if(ok) n++;
    });
    $('#qaCount').textContent = n ? n+' of '+QA.length+' questions shown. Tap one to see the answer.' : 'No match. Try another word, or use the “I will check” answer.';
  }
  search.addEventListener('input', filter);
  filter();

  /* ---------- Saved fields and progress ---------- */
  function sync(){
    $('#escName').textContent = (data.esc||'').trim() || 'your escalation contact';
    $$('[data-meter]').forEach(function(m){
      var all = $$('[data-group="'+m.dataset.meter+'"] input'), n = all.filter(function(x){return x.checked;}).length;
      m.querySelector('i').style.width = (n/all.length*100)+'%';
      m.querySelector('b').textContent = n+' of '+all.length+(m.dataset.meter==='ev' ? ' collected' : ' ready');
    });
    var p = $$('[data-group^="prep"] input');
    $('#prepChip').textContent = p.filter(function(x){return x.checked;}).length+'/'+p.length;
    work.forEach(function(w){ w.tab.classList.toggle('done', !!data['b'+w.i]); });
  }
  $$('[data-k]').forEach(function(el){
    var k = el.dataset.k, box = el.type==='checkbox';
    if(box) el.checked = !!data[k]; else if(data[k]!=null) el.value = data[k];
    el.addEventListener(box?'change':'input', function(){ data[k] = box ? el.checked : el.value; save(); sync(); });
  });
  sync();

  /* ---------- Masking demo ---------- */
  var MSG = {
    cover:'It looks hidden, but the text is still underneath.',
    move:'The name is still there. Covered is not hidden.',
    'delete':'The name is gone. Now save a new copy and search for the name to test it.'
  };
  $$('[data-demo]').forEach(function(b){
    b.addEventListener('click', function(){
      var m = b.dataset.demo;
      $('#demo').className = 'demo '+m;
      $('#demoText').textContent = m==='delete' ? '[Name removed]' : 'Test Person One';
      $('#demoMsg').textContent = MSG[m]; $('#demoMsg').classList.toggle('ok', m==='delete');
    });
  });

  /* ---------- Slides ---------- */
  var slides = $$('.slide'), at = -1, dots = $('#dots');
  slides.forEach(function(s,i){
    var d = document.createElement('i'); d.title = s.dataset.title;
    d.addEventListener('click', function(){ go(i); }); dots.appendChild(d);
  });
  function fromHash(){ var n = parseInt(location.hash.slice(1),10); return n>=1 && n<=slides.length ? n-1 : 0; }
  function show(i, focus){
    if(i===at) return;
    at = i;
    slides.forEach(function(s,j){ s.classList.toggle('on', j===i); });
    [].forEach.call(dots.children, function(d,j){ d.className = j===i ? 'on' : j<i ? 'seen' : ''; });
    document.body.classList.toggle('on-cover', i===0);
    $('#fill').style.width = (i/(slides.length-1)*100)+'%';
    $('#pos').textContent = (i+1)+' of '+slides.length+' · '+slides[i].dataset.title;
    $('#nextLabel').textContent = i===slides.length-1 ? 'Start again' : 'Next';
    window.scrollTo(0,0);
    if(focus) slides[i].querySelector('h1,h2').focus({preventScroll:true});
  }
  function go(i){
    i = (i+slides.length)%slides.length;
    if(i===at) return;
    history.pushState(null,'','#'+(i+1)); show(i, true);
  }
  window.addEventListener('popstate', function(){ show(fromHash(), true); });
  $('#next').addEventListener('click', function(){ go(at+1); });
  $('#back').addEventListener('click', function(){ if(at>0) go(at-1); });
  $$('[data-goto]').forEach(function(b){ b.addEventListener('click', function(){ go(+b.dataset.goto-1); }); });
  document.addEventListener('keydown', function(e){
    if(e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && e.target.type!=='checkbox') return;
    if(e.key==='ArrowRight' && at<slides.length-1) go(at+1);
    if(e.key==='ArrowLeft' && at>0) go(at-1);
  });
  show(fromHash());

  /* ---------- Print / clear ---------- */
  var opened = [];
  window.addEventListener('beforeprint', function(){
    opened = $$('details:not([open])'); opened.forEach(function(d){ d.open = true; });
    $$('.qa').forEach(function(d){ d.hidden = false; });
    $$('.brkline').forEach(function(d){ d.hidden = false; });
  });
  window.addEventListener('afterprint', function(){
    opened.forEach(function(d){ d.open = false; });
    $$('.brkline').forEach(function(d){ d.hidden = true; });
    filter();
  });
  $('#printBtn').addEventListener('click', function(){ window.print(); });
  $('#clearBtn').addEventListener('click', function(){
    if(!confirm('Clear all your ticks and notes on this device?')) return;
    data = {}; save(); location.reload();
  });
})();
