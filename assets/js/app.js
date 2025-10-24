// app.js
(function(){
  const el = {
    root: document.getElementById('main'),
    hero: document.getElementById('hero'),
    title: document.getElementById('service-title'),
    subtitle: document.getElementById('service-subtitle'),
    breadcrumbCurrent: document.getElementById('breadcrumb-current'),
    select: document.getElementById('serviceSelect'),
    introBody: document.getElementById('intro-body'),
    offeringsGrid: document.getElementById('offerings-grid'),
    whyGrid: document.getElementById('why-grid'),
    stepsList: document.getElementById('steps-list'),
    indicativeList: document.getElementById('indicative-list'),
    serviceField: document.getElementById('serviceField'),
    year: document.getElementById('year'),
    form: document.getElementById('contactForm'),
    formNote: document.getElementById('formNote')
  };

  function populateSelect(){
    el.select.innerHTML = SERVICE_DATA.map(s => `<option value="${s.id}">${s.title}</option>`).join('');
    el.serviceField.innerHTML = SERVICE_DATA.map(s => `<option value="${s.title}">${s.title}</option>`).join('');
  }

  function setHeroBackground(title){
    el.hero.setAttribute('data-bg', title);
    el.hero.dataset.bg = title;
  }

  function renderService(service){
    if(!service) return;
    document.title = `${service.title} – MyLoansAdvisor`;
    const metaDesc = document.querySelector('meta[name=description]');
    if(metaDesc){ metaDesc.setAttribute('content', `${service.subtitle}`); }
    el.title.textContent = service.title;
    el.subtitle.textContent = service.subtitle;
    el.breadcrumbCurrent.textContent = service.title;
    el.root.setAttribute('data-service', service.title);
    setHeroBackground(service.title);

    el.introBody.innerHTML = service.intro.map(p => `<p>${p}</p>`).join('');

    el.offeringsGrid.innerHTML = service.offerings.map(text => `
      <div class="card"><div class="icon">📌</div><div class="text">${text}</div></div>
    `).join('');

    el.whyGrid.innerHTML = service.benefits.map(b => `
      <div class="card"><div class="icon">${b.icon}</div><div>${b.text}</div></div>
    `).join('');

    el.stepsList.innerHTML = service.steps.map(step => `<li>${step}</li>`).join('');

    el.indicativeList.innerHTML = service.indicative.length
      ? service.indicative.map(i => `<li>${i}</li>`).join('')
      : '<li>Speak with our team for tailored terms.</li>';

    // Sync selector and form field
    el.select.value = service.id;
    [...el.serviceField.options].forEach(o => { if(o.value === service.title){ o.selected = true; }});
  }

  function getServiceById(id){
    return SERVICE_DATA.find(s => s.id === id);
  }

  function initRouting(){
    const params = new URLSearchParams(location.search);
    const id = params.get('service') || 'debt-syndication';
    renderService(getServiceById(id) || SERVICE_DATA[1]);
    el.select.addEventListener('change', () => {
      const chosen = getServiceById(el.select.value);
      if(chosen){
        renderService(chosen);
        const url = new URL(location.href);
        url.searchParams.set('service', chosen.id);
        history.replaceState({}, '', url);
      }
    });
  }

  function initForm(){
    if(el.year) el.year.textContent = new Date().getFullYear();
    el.form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(el.form).entries());
      if(data.company){ return; } // honeypot
      // Basic validation
      if(!data.name || !data.email || !data.phone || !data.service){
        el.formNote.textContent = 'Please fill all required fields.';
        el.formNote.style.color = '#b00020';
        return;
      }
      // Build mailto fallback
      const subject = encodeURIComponent(`Service Inquiry: ${data.service}`);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\nMessage: ${data.message || ''}`);
      const target = 'info@myloansadvisor.com,essdeellp@gmail.com';
      window.location.href = `mailto:${target}?subject=${subject}&body=${body}`;
      el.formNote.textContent = 'Opening your email client... If it does not open, email info@myloansadvisor.com';
      el.formNote.style.color = 'var(--muted)';
    });
  }

  function init(){
    populateSelect();
    initRouting();
    initForm();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
