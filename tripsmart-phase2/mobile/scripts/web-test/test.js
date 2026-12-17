const { chromium } = require('playwright');
const S = require('fs').readFileSync('/home/claude/tripsmart/mobile/src/screens.ts','utf8');
const screens=[...S.matchAll(/n: (\d+), title: '([^']+)', route: '([^']+)', access: '(\w+)'/g)].map(m=>({n:+m[1],title:m[2],route:m[3],access:m[4]}));
(async()=>{
 const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:420,height:860}}); const pg=await ctx.newPage();
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 const base='http://localhost:8099';
 const txt=async()=>(await pg.innerText('body'));
 const out=[];const ok=(name,c,extra='')=>{out.push((c?'PASS ':'FAIL ')+name+(extra?' :: '+extra:''));};
 await pg.goto(base+'/'); await pg.waitForTimeout(1500);
 ok('splash goes to onboarding on first run', pg.url().endsWith('/onboarding'), pg.url());
 await pg.getByText('Get started').click(); await pg.waitForTimeout(800);
 ok('onboarding goes to home', pg.url().endsWith('/home'), pg.url());
 let t=await txt();
 ok('guest tabs show Converter and Sign in, not My trips', /Converter/.test(t)&&/Sign in/.test(t)&&!/My trips/.test(t));
 // guest gating for every screen
 for(const s of screens){ if(s.n===1) continue; await pg.goto(base+s.route); await pg.waitForTimeout(700); t=await txt();
   if(s.access==='auth') ok(`guest ${s.n} ${s.title} redirects to login`, /3\. Login/.test(t)&&/returnTo|login/.test(pg.url()), pg.url());
   else ok(`guest ${s.n} ${s.title} opens`, new RegExp(`${s.n}\\. ${s.title}`).test(t)||(s.n===3&&/3\. Login/.test(t))); }
 // sign in via returnTo
 await pg.goto(base+'/trip/demo/budget'); await pg.waitForTimeout(700);
 await pg.getByText('Sign in as test user (stub)').click(); await pg.waitForTimeout(900);
 ok('after sign in returns to budget', pg.url().endsWith('/trip/demo/budget')&&/23\. Budget dashboard/.test(await txt()), pg.url());
 await pg.goto(base+'/home'); await pg.waitForTimeout(700); t=await txt();
 ok('signed-in tabs show My trips, Alerts, Profile', /My trips/.test(t)&&/Alerts/.test(t)&&/Profile/.test(t)&&!/Converter/.test(t));
 for(const s of screens){ if(s.n===1) continue; await pg.goto(base+s.route); await pg.waitForTimeout(600); t=await txt(); ok(`signed-in ${s.n} ${s.title} opens`, new RegExp(`${s.n}\\. ${s.title}`).test(t)); }
 console.log(out.join('\n')); console.log('page errors:',errs.length, errs.slice(0,3));
 const f=out.filter(x=>x.startsWith('FAIL')).length; console.log('TOTAL',out.length,'FAIL',f);
 await b.close();
})();
