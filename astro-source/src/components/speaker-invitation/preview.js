// The markup is a local snapshot of the four speaker steps. No HubSpot embed or remote form action.
document.querySelectorAll('[data-initially-hidden]').forEach((field) => {
  field.style.display = 'none';
  field.removeAttribute('data-initially-hidden');
});

queueMicrotask(function () {
  var f = document.getElementById('f');
  if (!f) return;
  var el = function (n) {
    return document.getElementById('f-' + n);
  };
  function txt(n) {
    var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT),
      t;
    while ((t = w.nextNode())) if (t.nodeValue.trim()) return t;
  }
  function mk(tag, cls, s) {
    var e = document.createElement(tag);
    e.className = cls;
    e.textContent = s;
    return e;
  }
  function set(n, from, to) {
    if (!n) return;
    var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT),
      t;
    while ((t = w.nextNode()))
      if (from.test(t.nodeValue)) {
        var v = t.nodeValue.replace(from, to);
        if (v !== t.nodeValue) t.nodeValue = v;
      }
  }
  function near(row, id, node, before) {
    var r = el(row);
    if (!r || document.getElementById(id)) return;
    var x = node();
    x.id = id;
    r.parentNode.insertBefore(x, before ? r : r.nextSibling);
  }
  function sub(id, s) {
    var l = el(id);
    if (l && !l.querySelector('small')) {
      var h = l.querySelector('span');
      if (h) h.appendChild(mk('small', '', s));
    }
  }
  function box(s) {
    return function () {
      var d = mk('div', 'cond', '');
      d.appendChild(mk('p', 'note', s));
      return d;
    };
  }
  /* The page template shortens this label to "Third choice"; keep the word "panel" in it */
  function third() {
    set(document.getElementById('f-3282201820685-label'), /^Third choice$/, 'Third panel choice');
  }
  /* Investment focus: [value saved in HubSpot, wording shown], in display order. Options not listed are hidden */
  var regions = '2790401933750',
    lists = {
      1940924794936: [
        ['AI', 'AI / Machine Learning'],
        ['AgriTech/FoodTech', 'AgriTech / FoodTech'],
        ['BioTech/Pharma', 'BioTech / Pharma'],
        ['Blockchain / Web3', 'Blockchain / Web3'],
        ['CleanTech', 'CleanTech'],
        ['Climate Tech', 'Climate Tech'],
        ['Consumer Products', 'Consumer Products'],
        ['Consumer Tech', 'Consumer Tech'],
        ['Cyber Security', 'Cybersecurity'],
        ['Healthcare IT', 'Digital Health / HealthTech'],
        ['eCommerce', 'eCommerce'],
        ['EdTech', 'EdTech'],
        ['Enterprise Tech', 'Enterprise Tech'],
        ['FinTech', 'FinTech / InsurTech'],
        ['Gaming', 'Gaming'],
        ['Hardware', 'Hardware / Deep Tech'],
        ['IoT', 'IoT'],
        ['LifeSciences/Healthcare', 'Life Sciences / Healthcare'],
        ['Marketing Tech', 'Marketing Tech'],
        ['MedTech', 'MedTech'],
        ['Mobile/Communication', 'Mobile / Communication'],
        ['Proptech', 'PropTech'],
        ['Robotics', 'Robotics'],
        ['SaaS', 'Software / SaaS'],
        ['VR / Metaverse', 'VR / Metaverse'],
      ],
    };
  lists[regions] = [
    'United States',
    'Canada',
    'UK',
    'Israel',
    'Europe',
    'Africa',
    'China',
    'Japan',
    'India',
    'Southeast Asia',
    'Mexico',
    'Central America',
    'South America',
  ].map(function (x) {
    return [x, x];
  });
  function regionBoxes() {
    return [].filter.call(el(regions).querySelectorAll('input[name]'), function (i) {
      return lists[regions].some(function (r) {
        return r[0] === i.value;
      });
    });
  }
  var filling = false;
  function options() {
    Object.keys(lists).forEach(function (id) {
      var g = el(id);
      if (!g) return;
      [].forEach.call(g.querySelectorAll('input[name]'), function (i) {
        var d = i.closest('label').parentNode,
          k = -1;
        lists[id].forEach(function (r, n) {
          if (r[0] === i.value) k = n;
        });
        if (k < 0) {
          if (d.style.display !== 'none') d.style.display = 'none';
          return;
        }
        if (d.style.order !== String(k)) d.style.order = String(k);
        var t = txt(i.closest('label'));
        if (t && t.nodeValue !== lists[id][k][1]) t.nodeValue = lists[id][k][1];
      });
    });
    /* "Global / flexible" ticks every region, so it is saved as all regions */
    var g = el(regions);
    if (g && !document.getElementById('globalRegion')) {
      var d = mk('div', '', ''),
        l = mk('label', 'hsfc-FieldLabel', ''),
        i = mk('input', 'hsfc-CheckboxInput', '');
      i.type = 'checkbox';
      i.id = 'globalRegion';
      l.appendChild(i);
      l.appendChild(mk('span', '', 'Global / flexible'));
      d.appendChild(l);
      d.style.order = '99';
      g.querySelector('.hsfc-CheckboxFieldGroup__Options').appendChild(d);
      i.addEventListener('change', function () {
        var want = i.checked,
          q = regionBoxes().filter(function (b) {
            return b.checked !== want;
          });
        filling = true;
        (function go() {
          var b = q.shift();
          if (!b) {
            filling = false;
            return;
          }
          if (b.checked !== want) b.click();
          setTimeout(go, 30);
        })();
      });
    }
    var a = document.getElementById('globalRegion');
    if (a && !filling) {
      var all = regionBoxes().every(function (b) {
        return b.checked;
      });
      if (a.checked !== all) a.checked = all;
    }
  }
  /* LP Panel and reception: each button picks the matching option in HubSpot's hidden menu */
  function buttons(n, rank) {
    var g = el(n);
    if (!g || g.querySelector('.pick')) return;
    var o = mk('div', 'hsfc-RadioFieldGroup__Options pick', '');
    o.setAttribute('role', 'radiogroup');
    o.setAttribute('aria-labelledby', 'f-' + n + '-label');
    [].slice
      .call(g.querySelectorAll('li'))
      .map(function (x) {
        return x.textContent;
      })
      .sort(function (a, b) {
        return rank(a) - rank(b);
      })
      .forEach(function (t) {
        var d = mk('div', '', ''),
          l = mk('label', 'hsfc-FieldLabel', ''),
          i = mk('input', 'hsfc-RadioInput', '');
        i.type = 'radio';
        i.name = 'pick-' + n;
        l.appendChild(i);
        l.appendChild(mk('span', '', t));
        d.appendChild(l);
        o.appendChild(d);
        i.addEventListener('change', function () {
          el(n + '-input').click();
          setTimeout(function () {
            [].forEach.call(g.querySelectorAll('li'), function (x) {
              if (x.textContent === t) x.click();
            });
          }, 60);
        });
      });
    g.appendChild(o);
  }
  /* LP Panel heading. The date line is whatever is in brackets at the end of the question in the form editor */
  function lpPanel() {
    var g = el('2276992743321'),
      l = el('2276992743321-label'),
      t = l && txt(l),
      m = t && t.nodeValue.match(/^(.*?)\s*\((.+)\)\s*$/);
    if (!g) return;
    if (m) t.nodeValue = m[1];
    if (!g.querySelector('h3')) {
      var h = mk('h3', '', 'LP Panel');
      h.appendChild(mk('span', 'opt', '— optional'));
      g.insertBefore(h, g.firstChild);
      if (m) g.insertBefore(mk('p', 'lpwhen', m[2]), h.nextSibling);
    }
  }
  /* Colleagues (optional): whatever is filled in is written, one person per line, into HubSpot's text box */
  var people = [{}],
    roles = ['Host investor table', 'Judge presentations'];
  function save() {
    var t = el('3148634950360-input');
    if (!t) return;
    var v = people
      .map(function (p) {
        return [
          p.name,
          p.title,
          p.email,
          roles
            .filter(function (r) {
              return p[r];
            })
            .join(' + '),
        ]
          .filter(Boolean)
          .join(', ');
      })
      .filter(Boolean)
      .join('\n');
    if (t.value === v) return;
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(t, v);
    ['input', 'change', 'focusout'].forEach(function (n) {
      t.dispatchEvent(new Event(n, { bubbles: true }));
    });
  }
  function person(p, n, list) {
    var r = mk('div', 'person', '');
    [
      ['name', 'Colleague’s name', 'Full name'],
      ['title', 'Job title', 'Partner, Principal, etc.'],
      ['email', 'Business email', 'colleague@firm.com'],
    ].forEach(function (c) {
      var l = mk('label', '', c[1]),
        i = document.createElement('input');
      i.type = c[0] === 'email' ? 'email' : 'text';
      i.placeholder = c[2];
      i.value = p[c[0]] || '';
      ['input', 'change'].forEach(function (e) {
        i.addEventListener(e, function (x) {
          x.stopPropagation();
          p[c[0]] = i.value.trim();
          save();
        });
      });
      l.appendChild(i);
      r.appendChild(l);
    });
    /* Suggested participation: tick either or both */
    var g = mk('div', 'roles', 'Suggested participation');
    g.setAttribute('role', 'group');
    g.setAttribute('aria-label', 'Suggested participation');
    roles.forEach(function (name) {
      var l = mk('label', '', ''),
        i = document.createElement('input');
      i.type = 'checkbox';
      i.checked = !!p[name];
      l.appendChild(i);
      l.appendChild(mk('span', '', name));
      g.appendChild(l);
      i.addEventListener('change', function (x) {
        x.stopPropagation();
        p[name] = i.checked;
        save();
      });
    });
    r.appendChild(g);
    if (n) {
      var b = mk('button', 'smallbutton', 'Remove this colleague');
      b.type = 'button';
      b.style.justifySelf = 'start';
      b.addEventListener('click', function () {
        people.splice(n, 1);
        draw(list);
        save();
      });
      r.appendChild(b);
    }
    return r;
  }
  function draw(list) {
    list.textContent = '';
    people.forEach(function (p, n) {
      list.appendChild(person(p, n, list));
    });
  }
  function colleagues() {
    var g = el('3148634950360');
    if (g && !g.querySelector('.people')) {
      g.appendChild(
        mk(
          'span',
          'hint',
          'Please share the details of the colleagues you would recommend. We’ll confirm their participation and availability directly.',
        ),
      );
      var list = mk('div', 'people', ''),
        b = mk('button', 'smallbutton', '+ Add another colleague');
      b.type = 'button';
      b.addEventListener('click', function () {
        people.push({});
        draw(list);
        save();
      });
      g.appendChild(list);
      g.appendChild(b);
      draw(list);
      save();
    }
    /* The extra "nominate" tick box is not needed once they have already chosen to nominate someone */
    var row = el('2850107473293'),
      a = el('2427295187539-input-1'),
      j = el('3581654030188-input-4');
    if (row) row.classList.toggle('away', !!((a && a.checked) || (j && j.checked)));
  }
  function run() {
    if (!f.querySelector('.hsfc-NavigationRow')) return;
    third();
    options();
    colleagues();
    buttons('2276992743321', function (s) {
      return /^Yes/.test(s) ? 0 : /^No$/.test(s) ? 1 : 2;
    });
    buttons('2248375049506', function (s) {
      return /^Yes/.test(s) ? 0 : /^Not sure/.test(s) ? 1 : 2;
    });
    lpPanel();
    var li = el('2788536080956-label'),
      lin = el('2788536080956-input');
    if (li && !li.querySelector('.opt')) li.appendChild(mk('span', 'opt', 'optional'));
    if (lin && !lin.placeholder) lin.placeholder = 'https://www.linkedin.com/in/...';
    set(
      el('3441961203057') && el('3441961203057').querySelector('.hsfc-FieldLabel'),
      /^Typical initial investment range/,
      'Typical initial investment size',
    );
    sub('2427295187539-label-0', 'Choose one or both hours.');
    sub('2427295187539-label-1', 'Share their details below.');
    var t = el('3225493829022');
    if (t) {
      set(t.querySelector('.hsfc-FieldLabel'), /\s*\(Tuesday, May 18 · Pacific time\)/, '');
      [].forEach.call(
        t.querySelectorAll('.hsfc-RadioFieldGroup__Options .hsfc-FieldLabel'),
        function (l) {
          if (l.querySelector('.opt')) return;
          var n = txt(l),
            m = n && n.nodeValue.match(/^(.*?)\s*(· .*)$/);
          if (m) {
            n.nodeValue = m[1];
            n.parentNode.appendChild(mk('span', 'opt', m[2]));
          }
        },
      );
      if (!t.querySelector('.hint'))
        t.appendChild(
          mk(
            'span',
            'hint',
            'Meetings are planned for up to 12 minutes each. A confirmed host may be featured on the summit’s Investor Meeting Hosts page. We’ll coordinate your meeting schedule in advance.',
          ),
        );
    }
    near(
      '3045603808571',
      'nominateNote',
      box('We’ll confirm your colleague’s table-hosting availability directly.'),
    );
    near(
      '3512135606167',
      'matchNote',
      box(
        'If you or your nominated colleague hosts a table, this fulfills the meeting participation expectation. You’re welcome to arrange additional one-on-one meetings throughout the summit.',
      ),
    );
    set(
      el('2046136920283'),
      /1-on-1 matchmaking throughout the summit/,
      '1-on-1 Matchmaking throughout the Summit',
    );
    set(
      el('2248375049506') && el('2248375049506').querySelector('.hsfc-FieldLabel'),
      /networking reception\?/,
      'networking reception on Tuesday, May 18, 6:15–7:30 PM?',
    );
    near(
      '2935331026184',
      'ackLegend',
      function () {
        var d = mk('div', 'legend', 'Participation acknowledgement ');
        d.appendChild(mk('span', 'hsfc-FieldLabel__RequiredIndicator', '*'));
        return d;
      },
      true,
    );
    near('2935331026184', 'endNote', function () {
      return mk(
        'p',
        'endnote',
        "Your preferences help us coordinate the program and investor meetings. We'll be in touch to confirm your participation and share next steps.",
      );
    });
    var a = el('2427295187539-input-0'),
      b = el('2427295187539-input-1'),
      n = document.getElementById('nominateNote'),
      m = document.getElementById('matchNote');
    if (a && b && n && m) {
      n.classList.toggle('show', b.checked);
      m.classList.toggle('show', a.checked || b.checked);
    }
  }
  var q = false;
  function later() {
    if (q) return;
    q = true;
    setTimeout(function () {
      q = false;
      run();
    }, 40);
  }
  new MutationObserver(later).observe(f, { childList: true, subtree: true });
  new MutationObserver(third).observe(f, { characterData: true, subtree: true });
  f.addEventListener('change', later);
  later();
});

(function () {
  var heads = [
    [
      'Speaking & judging',
      'Tell us which panels you’d like to join and when you’re available to judge startup pitches.',
    ],
    [
      'Meet the founders',
      'Host an investor table or nominate a colleague to meet founders on your firm’s behalf.',
    ],
    [
      'Your investment focus',
      'Which startups would you like to meet? We’ll use your answers to match you with founders and panel topics.',
    ],
    [
      'Your speaker profile',
      'Tell us how to introduce you on the summit website, in the event app and in the program.',
    ],
  ];
  /* Labels: [HubSpot field id, new wording (or null to keep the form's), small grey note] */
  var labels = [
    ['3282201820685', 'Third panel choice', 'optional'],
    ['3387670917497', 'What would you like to discuss?', 'optional'],
    ['3181657681925', 'Preferred topic', 'optional'],
    ['3296911683093', 'Would you like to lead a roundtable?', ''],
    ['1854934795256', null, 'optional'],
    ['3441961203057', null, 'optional'],
    ['1930807263213', null, 'optional'],
    ['3377140922992', null, 'optional'],
    ['2517572988634', null, 'optional'],
    ['2036174965032', null, 'if applicable'],
    ['2348003305957', 'Mobile number', 'for onsite coordination'],
    ['3494309445214', 'Assistant’s name', 'optional'],
    ['2351441089877', 'Assistant’s work email', 'optional'],
    ['2248375049506', null, 'optional'],
    ['2828600984951', null, 'optional'],
  ];
  var hints = {
    6: '',
    5: '',
    3: '',
    3094162108504: 'Please select',
    2451297901953: 'Please select',
    3282201820685: 'Please select',
    2248375049506: 'Please select',
    3387670917497: 'Tell us about an investment theme or perspective you’d like to share.',
    3181657681925: 'Suggested topic or area of expertise',
    1854934795256: 'Other focus',
    1930807263213: 'Number',
    3377140922992: 'For example, growth-stage climate companies commercializing energy storage.',
    2517572988634: 'For example, Wednesday morning only.',
    2522358391121: 'Partner, Managing Director, etc.',
    1849161291944: 'Your firm',
    2036174965032: 'https://',
    3494309445214: 'Name',
    2351441089877: 'assistant@firm.com',
    2319560613869: 'Tell us about your role and investment experience.',
    2828600984951: 'Share any scheduling considerations.',
  };
  var choices = ['3094162108504', '2451297901953', '3282201820685'];
  var get = function (id) {
      return document.getElementById(id);
    },
    el = function (n) {
      return get('f-' + n);
    },
    form = get('f'),
    main = get('main'),
    current = 0,
    ready = false;
  function textNode(n) {
    var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT),
      t;
    while ((t = w.nextNode())) if (t.nodeValue.trim()) return t;
    return null;
  }
  function setText(n, v) {
    var t = n && textNode(n);
    if (t && t.nodeValue !== v) t.nodeValue = v;
  }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function steps() {
    return [].slice.call(form.querySelectorAll('.hsfc-Step'));
  }
  function shown() {
    var s = steps();
    for (var i = 0; i < s.length; i++)
      if (getComputedStyle(s[i]).display !== 'none' && s[i].querySelector('.hsfc-NavigationRow'))
        return i;
    return -1;
  }
  function decorate() {
    var h, first, b, e;
    labels.forEach(function (l) {
      var f = el(l[0]),
        lab = f && f.querySelector('.hsfc-FieldLabel');
      if (!lab) return;
      if (l[1]) setText(lab, l[1]);
      if (l[2] && !lab.querySelector('.opt')) lab.appendChild(make('span', 'opt', l[2]));
    });
    Object.keys(hints).forEach(function (k) {
      var i = get('f-' + k + '-input');
      if (i && i.placeholder !== hints[k]) i.placeholder = hints[k];
    });
    e = el('3282201820685');
    if (e && !get('panelError')) {
      b = make('div', 'message');
      b.id = 'panelError';
      b.setAttribute('role', 'alert');
      e.appendChild(b);
    }
    h = el('2539105612351');
    if (h && !h.querySelector('.when')) {
      first = h.querySelector('p strong');
      if (first && /\(optional\)/.test(first.textContent)) {
        first.textContent = first.textContent.replace(/\s*\(optional\)/, '');
        first.appendChild(make('span', 'opt', 'optional'));
        first.lastChild.style.cssText = 'font-size:12px!important;color:#62778b!important';
      }
      b = make('p', 'when');
      b.appendChild(make('b', '', 'Tuesday, May 18 · 5:30–6:15 PM Pacific'));
      h.appendChild(b);
    }
    steps().forEach(function (s, i) {
      var bar = s.querySelector('.hsfc-NavigationRow__Buttons');
      if (!bar) return;
      var bs = [].slice.call(bar.querySelectorAll('.hsfc-Button'));
      if (i === 0 && !bar.querySelector('.fakeback')) {
        var x = make('button', 'hsfc-Button fakeback', 'Back');
        x.type = 'button';
        x.disabled = true;
        bar.insertBefore(x, bar.firstChild);
      }
      bs.forEach(function (q) {
        var t = q.textContent.trim();
        if (t === 'Next') setText(q, 'Continue');
        else if (t === 'Previous') setText(q, 'Back');
        else if (t === 'Submit') setText(q, 'Submit my preferences');
      });
    });
    e = el('2319560613869');
    if (e && e.querySelector('textarea') && !get('wordCount')) {
      b = make('span', 'hint', '0 / 200 words');
      b.id = 'wordCount';
      e.appendChild(b);
    }
  }
  function draw() {
    var i = shown(),
      done = false;
    if (i >= 0) {
      ready = true;
      get('loading').style.display = 'none';
    } else if (ready && !form.querySelector('.hsfc-NavigationRow')) done = true;
    else return;
    var moved = done || i !== current;
    if (done) i = 4;
    main.classList.toggle('finished', done);
    get('mainhead').style.display = done ? 'none' : 'block';
    if (!done) {
      get('progress').textContent = 'Step ' + (i + 1) + ' of 4';
      get('progressbar').style.width = 25 * (i + 1) + '%';
      get('stepTitle').textContent = heads[i][0];
      get('stepDesc').textContent = heads[i][1];
    }
    if (moved && i !== current) {
      current = i;
      get('stepTitle').focus({ preventScroll: true });
      main.scrollIntoView({ block: 'start' });
    }
  }
  function panelCheck() {
    if (!get('panelError')) return;
    var v = choices.map(function (n) {
        var i = get('f-' + n + '-input');
        return i ? i.value : '';
      }),
      flex = /^Open to/,
      used = v.filter(function (x) {
        return x && !flex.test(x);
      });
    get('panelError').textContent = used.some(function (x, i) {
      return used.indexOf(x) !== i;
    })
      ? 'Please choose different panels, or select ‘Open to a panel’ for flexibility.'
      : '';
    choices.forEach(function (n, i) {
      var f = el(n);
      if (f)
        [].forEach.call(f.querySelectorAll('li'), function (li) {
          var t = li.textContent;
          li.classList.toggle('taken', t !== v[i] && used.indexOf(t) > -1);
        });
    });
  }
  /* Judging rounds: "any" ticks all three, "prefer not" clears the rest */
  var busy = false;
  function rounds(t) {
    var box = function (i) {
        return get('f-3581654030188-input-' + i);
      },
      n = +t.id.split('-').pop(),
      want = {};
    if (n === 5 && t.checked) want = { 0: false, 1: false, 2: false, 3: false, 4: false };
    else if (n === 3) {
      want = { 0: t.checked, 1: t.checked, 2: t.checked };
      if (t.checked) want[5] = false;
    } else if (n < 3) {
      want[3] = [0, 1, 2].every(function (i) {
        return box(i).checked;
      });
      if (t.checked) want[5] = false;
    } else if (n === 4 && t.checked) want = { 5: false };
    var list = Object.keys(want).filter(function (k) {
      return box(k) && box(k).checked !== want[k];
    });
    busy = true;
    (function next() {
      var k = list.shift();
      if (k === undefined) {
        busy = false;
        referral();
        return;
      }
      if (box(k).checked !== want[k]) box(k).click();
      setTimeout(next, 40);
    })();
  }
  function referral() {
    var c = get('f-3581654030188-input-4'),
      r = get('referral');
    if (c && r) r.classList.toggle('show', c.checked);
  }
  form.addEventListener('change', function (e) {
    if (/^f-3581654030188-input-/.test(e.target.id) && !busy)
      setTimeout(function () {
        rounds(e.target);
      }, 30);
    setTimeout(panelCheck, 80);
  });
  form.addEventListener('input', function (e) {
    if (e.target.id === 'f-2319560613869-input' && get('wordCount')) {
      var t = e.target.value.trim();
      get('wordCount').textContent = (t ? t.split(/\s+/).length : 0) + ' / 200 words';
    }
  });
  ['click', 'keyup'].forEach(function (n) {
    form.addEventListener(n, function () {
      setTimeout(panelCheck, 80);
    });
  });
  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    setTimeout(function () {
      queued = false;
      if (form.querySelector('.hsfc-Step')) decorate();
      draw();
    }, 20);
  }).observe(form, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class'],
  });
})();

// Local preview. No account, form submission, analytics, file upload or storage.
(() => {
  const f = document.getElementById('f'),
    el = (id) => document.getElementById('f-' + id);
  const steps = Array.from(f.querySelectorAll('.hsfc-Step'));
  let current = 0;
  el(15).disabled = false;
  function go(i) {
    if (i < 0 || i >= steps.length) return;
    current = i;
    steps.forEach((s, n) => (s.style.display = i === n ? '' : 'none'));
  }
  f.addEventListener('demo-skip', (e) => go(e.detail));
  // Keep the existing three property names, ordered by the speaker's selections.
  const tracks = document.getElementById('judge');
  const options = Array.from(tracks.querySelectorAll('.track-option'));
  const slots = Array.from(tracks.querySelectorAll('input[type=hidden]'));
  const count = document.getElementById('track-count');
  const hint = document.getElementById('track-hint');
  const ranked = new Set();
  const instructions = hint.textContent;

  function updateTracks() {
    const picks = Array.from(ranked);
    const full = picks.length === slots.length;
    slots.forEach((slot, i) => {
      slot.value = picks[i]?.value ?? '';
    });
    for (const option of options) {
      const rank = picks.indexOf(option) + 1;
      option.disabled = full && !rank;
      option.checked = rank > 0;
      if (rank) {
        option.dataset.rank = String(rank);
        option.setAttribute('aria-label', option.value + ', choice ' + rank);
      } else {
        delete option.dataset.rank;
        option.removeAttribute('aria-label');
      }
    }
    hint.textContent = full ? 'Deselect a track to choose another.' : instructions;
    count.textContent = picks.length + ' of ' + slots.length + ' selected';
  }

  tracks.addEventListener('change', (event) => {
    const option = event.target;
    if (!options.includes(option)) return;
    if (option.checked && ranked.size < slots.length) ranked.add(option);
    if (!option.checked) ranked.delete(option);
    updateTracks();
  });
  updateTracks();

  function conditional() {
    const picked = (id) => !!el(id + '-input')?.checked;
    const is = (id, n) => !!el(id + '-input-' + n)?.checked;
    const reveal = (id, show) => {
      el(id).style.display = show ? '' : 'none';
    };
    const judges = [0, 1, 2, 3].some((i) => is(3581654030188, i));
    const nominate = is(3581654030188, 4) || is(2427295187539, 1) || picked(3292025957455);
    tracks.hidden = !judges;
    tracks.disabled = !judges;
    [2500034175448, 3344248886030].forEach((id) => reveal(id, nominate));
    reveal(1882193011609, is(3296911683093, 0));
    reveal(1826036943672, is(2427295187539, 0));
    reveal(3418207427856, is(2427295187539, 2));
    reveal(1825320139895, is(2427295187539, 2) && is(2304537309272, 1));
  }
  function close() {
    f.querySelectorAll('.hsfc-DropdownOptions').forEach((d) => (d.style.display = 'none'));
    f.querySelectorAll('[role=combobox]').forEach((d) => d.setAttribute('aria-expanded', 'false'));
  }
  const form = f.querySelector('form');
  form.addEventListener('submit', (e) => e.preventDefault());
  document.getElementById('f').classList.add('initialized');
  document.addEventListener('click', (e) => {
    const box = e.target.closest('.hsfc-DropdownInput'),
      item = e.target.closest('li[role=option]');
    if (item) {
      const input = box.querySelector('[role=combobox]');
      input.value = item.textContent === '--None--' ? '' : item.textContent;
      box.querySelector('[type=hidden]').value = input.value;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      close();
    } else if (box) {
      const list = box.querySelector('.hsfc-DropdownOptions'),
        active = list.style.display !== 'none';
      close();
      if (!active) {
        list.style.display = 'block';
        box.querySelector('input').setAttribute('aria-expanded', 'true');
      }
    } else close();
    const b = e.target.closest('.hsfc-NavigationRow .hsfc-Button');
    if (!b || b.disabled) return;
    e.preventDefault();
    if (b.nextElementSibling) go(current - 1);
    else if (current < 3) go(current + 1);
    else {
      document.body.classList.add('sent');
      const section = document.querySelector('#sent section');
      section.innerHTML =
        '<h2 tabindex="-1">Preview complete</h2><p>This is the end of the speaker form. Your answers stayed in this window. No information was sent.</p><button type="button" class="west-cta">Return to form</button>';
      section.querySelector('button').onclick = () => {
        document.body.classList.remove('sent');
        document.getElementById('main').scrollIntoView({ block: 'start' });
      };
      window.scrollTo(0, 0);
      section.querySelector('h2').focus();
    }
  });
  f.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (!e.target.closest('.hsfc-DropdownInput')) return;
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault();
      e.target.click();
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const c = e.target.closest('.hsfc-DropdownInput'),
        list = [...c.querySelectorAll('li')];
      if (c.querySelector('.hsfc-DropdownOptions').style.display === 'none')
        c.querySelector('input').click();
      const choices = list.filter((n) => n.offsetHeight > 0),
        k = choices.indexOf(e.target);
      choices[
        k < 0 ? 0 : (k + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length
      ]?.focus();
    }
  });
  f.addEventListener('change', conditional);
  conditional();
})();

(() => {
  'use strict';
  const by = (id) => document.getElementById(id);
  const hs = (id) => by('f-' + id);
  const form = by('f'),
    preview = true;
  const all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const make = (tag, cls, copy) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (copy) el.textContent = copy;
    if (tag === 'button') el.type = 'button';
    return el;
  };
  const title = by('guideTitle'),
    guide = by('guide'),
    content = by('guideBody');
  const header = by('site-head');
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 8);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  const toggle = by('toggleNav'),
    mobile = by('mobileNav');
  function menu(open) {
    mobile.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.onclick = () => menu(mobile.hidden);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobile.hidden) {
      menu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (!mobile.hidden && !toggle.contains(e.target)) {
      if (mobile.contains(e.target)) toggle.focus();
      menu(false);
    }
    if (!btn) return;
    if (btn.dataset.open === 'agenda') {
      content.replaceChildren(by('schedule').content.cloneNode(true));
      openGuide('Speaker schedule');
    } else topicsGuide();
  });
  window.addEventListener('resize', () => {
    if (innerWidth > 760) menu(false);
  });
  function openGuide(label) {
    title.textContent = label;
    if (!guide.open) guide.showModal();
    guide.scrollTop = 0;
    by('dismiss').focus({ preventScroll: true });
  }
  by('dismiss').onclick = () => guide.close();
  guide.addEventListener('click', (e) => {
    const rect = guide.getBoundingClientRect();
    if (
      e.target === guide &&
      (e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom)
    )
      guide.close();
  });
  const topics = all('.panel-list details', by('panelTemplate').content).map((d) => ({
    title: d.querySelector('summary').textContent,
    when: d.querySelector('small').textContent,
    body: d.querySelector('p').textContent,
  }));
  function topicsGuide() {
    content.replaceChildren(make('p', '', 'Nine sessions across two days. All times are Pacific.'));
    topics.forEach((t) => {
      const row = make('details');
      row.append(make('summary', '', t.title), make('small', '', t.when + ' PT'), make('p', '', t.body));
      content.append(row);
    });
    openGuide('Panel topics');
  }
  const ids = [3094162108504, 2451297901953, 3282201820685];
  const bases = ['First', 'Second', 'Third'];
  const field = (id) => hs(id + '-input');
  const val = (id) => field(id)?.value.trim() || '';
  const opt = (id, i) => !!hs(id + '-input-' + i)?.checked;
  const icon =
    '<svg aria-hidden="true" class="arrow" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
  let rankBox,
    buttons = [],
    pending = false;
  function refreshRanks() {
    buttons.forEach((btn, i) => {
      const name = val(ids[i]),
        entry = topics.find((t) => name.startsWith(t.title));
      btn.classList.toggle('picked', !!name);
      const copy = entry?.title || name || (i === 2 ? 'Optional' : 'Select a panel');
      const small = btn.querySelector('small');
      if (small.textContent !== copy) small.textContent = copy;
      btn.setAttribute('aria-label', bases[i] + ' panel choice, ' + copy);
    });
  }
  function selectPanel(i, name) {
    if (pending) return;
    const id = ids[i],
      input = field(id);
    guide.close();
    if (val(id) === name) return;
    pending = true;
    input.click();
    setTimeout(() => {
      const choice = all('li', hs(id)).find((li) => li.textContent.trim() === name);
      if (choice) choice.click();
      setTimeout(() => {
        pending = false;
        if (val(id) !== name) {
          rankBox.hidden = true;
          ids.forEach((n) => hs(n).parentElement.classList.remove('ranked-hidden'));
          input.focus();
        } else {
          refreshRanks();
          overlaps();
          clearErrors();
          buttons[i].focus({ preventScroll: true });
        }
      }, 130);
    }, 65);
  }
  function picker(n) {
    const text = all('li', hs(ids[n]))
      .map((el) => el.textContent.trim())
      .filter((v) => v && v !== '--None--');
    content.replaceChildren(
      make(
        'p',
        '',
        'Select a panel or choose the flexible option at the bottom. All times are Pacific.',
      ),
    );
    for (const name of text) {
      const taken = ids.findIndex((id) => val(id) === name),
        inUse = taken !== -1 && taken !== n && !/^Open to/.test(name);
      const t = topics.find((v) => name.startsWith(v.title));
      const group = make('div', 'session'),
        pick = make('button', '', t?.title || name);
      pick.setAttribute('aria-pressed', String(val(ids[n]) === name));
      if (t)
        pick.append(
          make(
            'span',
            '',
            t.when + ' PT' + (inUse ? ' · Your ' + bases[taken].toLowerCase() + ' choice' : ''),
          ),
        );
      pick.disabled = inUse;
      pick.onclick = () => selectPanel(n, name);
      group.append(pick);
      if (t) {
        const d = make('details');
        d.append(make('summary', '', 'Session details'), make('p', '', t.body));
        group.append(d);
      }
      content.append(group);
    }
    openGuide('Choose your ' + bases[n].toLowerCase() + ' panel');
  }
  function buildRanks() {
    const anchor = hs(2388998330983);
    if (!anchor || anchor.querySelector('.choose')) return;
    anchor.replaceChildren();
    const head = make('div', 'choose'),
      question = make('div', 'question', 'Which panels would you like to join?');
    question.append(make('span', 'hsfc-FieldLabel__RequiredIndicator', '*'));
    const link = make('button', 'textlink', 'View all 9 panels');
    link.dataset.open = 'topics';
    head.append(question, link);
    anchor.append(
      head,
      make(
        'div',
        'details',
        'Choose two panels in order of preference. You can add a third if you like.',
      ),
    );
    if (!ids.every((id) => hs(id)?.querySelectorAll('li').length >= 9)) return;
    rankBox = make('div', 'ranks');
    anchor.append(rankBox);
    buttons = ids.map((id, i) => {
      const btn = make('button', 'rank'),
        lbl = make('span');
      lbl.append(make('strong', '', bases[i] + ' choice'), make('small'));
      btn.append(lbl);
      btn.insertAdjacentHTML('beforeend', icon);
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.onclick = () => picker(i);
      rankBox.append(btn);
      hs(id).parentElement.classList.add('ranked-hidden');
      return btn;
    });
    refreshRanks();
  }
  function display(id, text) {
    const label = hs(id);
    if (!label) return;
    const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode()))
      if (node.nodeValue.trim()) {
        if (node.nodeValue !== text) node.nodeValue = text;
        break;
      }
  }
  function section(id, key, heading, description) {
    if (!hs(id) || by(key)) return;
    const block = make('div', 'subhead');
    block.id = key;
    block.append(make('h3', '', heading), make('p', 'details', description));
    hs(id).before(block);
  }
  function overlaps() {
    if (!by('clash')) return;
    const committee = ids.some((id) => val(id).startsWith('Inside the Investment Committee'));
    const lp = !!hs(2276992743321)
      ?.querySelector('.pick input:checked')
      ?.closest('label')
      .textContent.trim()
      .startsWith('Yes');
    by('clash').hidden = [committee, lp, opt(3296911683093, 0)].filter(Boolean).length < 2;
  }
  function mount() {
    if (!form.querySelector('.hsfc-Step__Content') || !by('endNote')) return;
    buildRanks();
    display('3-label', 'Work email');
    display('3581654030188-label', 'Which rounds can you judge?');
    [
      'Round I · 10:00 AM',
      'Round II · 11:40 AM',
      'Round III · 1:50 PM',
      'All three rounds',
      'Nominate a colleague to judge',
      'I won’t be judging',
    ].forEach((s, i) => display('3581654030188-label-' + i, s));
    display('3581654030188-description', 'Choose at least two rounds if your schedule allows.');
    display('2276992743321-label', 'Would you like to attend the LP panel?');
    display('2427295187539-label', 'Who can host an investor table?');
    ['I’ll host a table', 'I’ll nominate a colleague', 'Neither of us can host'].forEach((s, i) =>
      display('2427295187539-label-' + i, s),
    );
    display('3292025957455-label', 'I’d like to nominate a colleague to host or judge.');
    display('3441961203057-label', 'Typical first investment (USD)');
    display('1930807263213-label', 'Companies in your portfolio');
    display('2248375049506-label', 'Will you join us for the networking reception?');
    ['Yes, actively', 'Selectively', 'No new investments'].forEach((s, i) =>
      display('3274049148696-label-' + i, s),
    );
    display(
      '1940924794936-label',
      opt(3274049148696, 2) ? 'Which sectors do you focus on?' : 'Which sectors do you invest in?',
    );
    display('3389677437800-label', 'Which stages do you focus on?');
    section(
      2313016132794,
      'judge-intro',
      'Judging startup pitches',
      'Wednesday, May 19 · Pacific time. Judges score presentations and give founders written feedback.',
    );
    section(
      3044616422980,
      'tuesday',
      'Tuesday evening',
      'May 18 · 5:30–6:15 PM Pacific. You can attend the LP panel or lead a small roundtable with founders and investors. Both are optional.',
    );
    if (by('tuesday') && !by('clash')) {
      const notice = make(
        'div',
        'conflict',
        'Two or more of your preferences start at 5:30 PM on Tuesday. You can keep them as alternatives. We’ll confirm your schedule with you.',
      );
      notice.id = 'clash';
      notice.hidden = true;
      notice.setAttribute('role', 'status');
      by('tuesday').after(notice);
    }
    if (hs(2427295187539) && !by('table-time')) {
      const box = make(
        'div',
        'details',
        'Tuesday, May 18 · 3:30–5:30 PM Pacific. If no one hosts, we ask you to accept at least seven one-on-one meetings over the two days.',
      );
      box.id = 'table-time';
      hs('2427295187539-label').after(box);
    }
    section(
      1922339537517,
      'bio-title',
      'Your bio and images',
      'Add a short biography, headshot and firm logo for your speaker profile.',
    );
    section(
      3512135606167,
      'meeting-title',
      'One-on-one meetings',
      'We’ll schedule meetings around your speaking and judging commitments. If no one from your firm hosts a table, we ask you to meet at least seven companies over the two days.',
    );
    section(
      2373764750631,
      'evening-title',
      'Networking reception',
      'Tuesday, May 18 · 6:15–7:30 PM Pacific.',
    );
    if (preview) {
      if (hs('15').textContent.trim() !== 'Finish preview') hs('15').textContent = 'Finish preview';
      for (const b of all('.hsfc-NavigationRow .hsfc-Button:not(.fakeback)', form)) b.disabled = false;
    }
    refreshRanks();
    overlaps();
  }
  let queued = false;
  function later() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      mount();
    });
  }
  new MutationObserver(later).observe(form, { subtree: true, childList: true });
  form.addEventListener('change', later);
  form.addEventListener('click', () => setTimeout(later, 250));
  const active = () => all('.hsfc-Step', form).find((s) => s.getClientRects().length);
  function clearErrors() {
    all('.inline-error', form).forEach((el) => el.remove());
    all('[aria-errormessage="fieldWarning"]', form).forEach((el) =>
      el.removeAttribute('aria-errormessage'),
    );
  }
  function invalid(el, message) {
    clearErrors();
    const alert = make('span', 'inline-error', message);
    alert.id = 'fieldWarning';
    alert.setAttribute('role', 'alert');
    const target =
      el.closest(
        '.ranks,.hsfc-CheckboxFieldGroup,.hsfc-RadioFieldGroup,.hsfc-CheckboxField,.hsfc-DropdownField',
      ) || el;
    if (el.classList.contains('track-option')) {
      by('track-hint').parentElement.after(alert);
    } else {
      target.after(alert);
    }
    el.setAttribute('aria-errormessage', 'fieldWarning');
    el.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'center' });
    return false;
  }
  function validate() {
    clearErrors();
    const step = active();
    if (!step) return false;
    const visible = (e) => !!e?.getClientRects().length;
    for (const input of all('input,textarea', step)) {
      if (!visible(input)) continue;
      if (input.classList.contains('track-option')) {
        if (!by('judge').querySelector('.track-option:checked'))
          return invalid(input, 'Select at least one judging track.');
        continue;
      }
      const label =
        by(input.getAttribute('aria-labelledby'))?.textContent.split('*')[0].trim().toLowerCase() ||
        'this field';
      if (input.getAttribute('aria-required') === 'true' || input.required) {
        if (input.type === 'checkbox' || input.type === 'radio') {
          const group =
            input.closest('[role=group],[role=radiogroup],.hsfc-CheckboxField') ||
            input.closest('label');
          if (!group.querySelector('input:checked'))
            return invalid(
              input,
              input.type === 'radio'
                ? 'Choose an option.'
                : input.closest('.hsfc-CheckboxField')
                  ? 'Please confirm your participation.'
                  : 'Select at least one option.',
            );
        } else if (!input.value.trim() || input.value === '--None--') {
          return invalid(
            input,
            input.readOnly ? 'Select a preference.' : 'Enter your ' + label.replace(/^your /, '') + '.',
          );
        }
      }
      if (
        input.value &&
        (input.type === 'email' || input === field(2351441089877)) &&
        !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value.trim())
      )
        return invalid(input, 'Enter a valid email address.');
      if (input.type === 'number' && !input.validity.valid)
        return invalid(input, 'Enter a valid number.');
      if (input === field(2319560613869) && val(2319560613869).split(/\s+/).length > 200)
        return invalid(input, 'Shorten your bio to 200 words or fewer.');
      if (input === field(3) && rankBox && !rankBox.hidden) {
        for (const [i, n] of ids.entries()) {
          const v = val(n);
          if (i < 2 && !v)
            return invalid(
              buttons[i],
              'Choose your ' + bases[i].toLowerCase() + ' panel or select the flexible option.',
            );
          if (v && !v.startsWith('Open to') && ids.slice(0, i).some((id) => val(id) === v))
            return invalid(buttons[i], 'Select a different panel for each preference.');
        }
      }
    }
    return true;
  }
  form.addEventListener('input', clearErrors);
  form.addEventListener('change', clearErrors);
  form.addEventListener(
    'click',
    (event) => {
      const btn = event.target.closest('.hsfc-NavigationRow__Buttons .hsfc-Button:last-child');
      if (btn && !document.body.classList.contains('review') && (pending || !validate())) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  form.addEventListener(
    'keydown',
    (event) => {
      if (
        event.key === 'Enter' &&
        !event.isComposing &&
        event.target.matches(
          'input:not([type=file]):not([type=checkbox]):not([type=radio]):not([role=combobox])',
        )
      ) {
        event.preventDefault();
        event.stopPropagation();
        const next = active()?.querySelector('.hsfc-NavigationRow__Buttons .hsfc-Button:last-child');
        if (next && next !== hs('15')) next.click();
      }
    },
    true,
  );
  if (preview) {
    const controls = make('div', 'demo-links');
    controls.append(make('span', '', 'No data is sent'));
    ['1. Speaking', '2. Meetings', '3. Investment focus', '4. Profile'].forEach((name, i) => {
      const btn = make('button', '', name);
      btn.onclick = () => {
        form.dispatchEvent(new CustomEvent('demo-skip', { detail: i }));
        by('main').scrollIntoView({ block: 'start' });
        clearErrors();
      };
      controls.append(btn);
    });
    document.querySelector('.footer').before(controls);
  }
  mount();
})();
