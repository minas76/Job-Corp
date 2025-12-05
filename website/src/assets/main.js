// Minimal JS for cookie consent, analytics gating, and onboarding form
(function(){
  const CONSENT_KEY='jc_cookie_consent_v1';

  function hasConsent(){return localStorage.getItem(CONSENT_KEY)==='true'}

  function enableAnalytics(){
    // Plausible example — replace with your site domain and script
    if(window.plausibleLoaded) return;
    const script=document.createElement('script');
    script.defer=true;
    script.setAttribute('data-domain','example.com');
    script.src='https://plausible.io/js/plausible.js';
    document.head.appendChild(script);
    window.plausibleLoaded=true;
  }

  function showCookieBanner(){
    if(localStorage.getItem(CONSENT_KEY)!==null) return;
    const banner=document.createElement('div');
    banner.className='cookie-banner';
    banner.innerHTML=`<div>We use analytics to improve the Job Club. Accept to enable.</div>`;
    const accept=document.createElement('button'); accept.textContent='Accept';
    const decline=document.createElement('button'); decline.textContent='Decline';
    accept.onclick=()=>{localStorage.setItem(CONSENT_KEY,'true'); enableAnalytics(); banner.remove();};
    decline.onclick=()=>{localStorage.setItem(CONSENT_KEY,'false'); banner.remove();};
    banner.appendChild(accept); banner.appendChild(decline);
    document.body.appendChild(banner);
  }

  if(hasConsent()) enableAnalytics(); else showCookieBanner();

  // Onboarding form: POST to webhook + client-side detection of missing assets
  const form=document.getElementById('onboard-form');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const data=new FormData(form);
      const payload=Object.fromEntries(data.entries());
      // detect basic missing assets
      payload.missing = [];
      if(!payload.linkedin) payload.missing.push('linkedin');
      if(!payload.github) payload.missing.push('github');
      if(!payload.portfolio) payload.missing.push('portfolio');

      const webhook=form.dataset.webhookUrl || window.__ONBOARD_WEBHOOK_URL__;
      try{
        if(webhook && !webhook.includes('__ONBOARD')){
          await fetch(webhook,{
            method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)
          });
        }
        // show result and checklist
        const result=document.getElementById('onboard-result');
        if(payload.missing.length){
          result.innerHTML=`Thanks ${payload.name}. We detected missing assets: ${payload.missing.join(', ')}. A personalized checklist has been created.`
        } else {
          result.textContent=`Thanks ${payload.name}. Your profile is complete — welcome!`;
        }
      }catch(err){
        document.getElementById('onboard-result').textContent='Submission failed. Please contact the Job Club team.';
      }
    });
  }
})();
