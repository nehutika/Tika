let cmReply=null,cmOpen=new Set(),cmPid=null,lpDone=false,lp=null,fmap={},onBack=null,confMode=/type=signup/.test(location.hash+location.search),welcomeShow=confMode,pre="",codeCtx=null,mailCtx=null,mailT=null,setupF=null,epDirty=false,avBust=0,vchk=null,recMode=/type=recovery/.test(location.hash+location.search),linkErr=/error_code=otp_expired|error=access_denied/.test(location.hash);
const SBU="https://dwtscjuueknglaxwkvqb.supabase.co",SBK="sb_publishable_9rNKRbcBWuhxsql7BXNlxg_CnGBqqpN",authStore={
  _p:()=>{try{return window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()&&Capacitor.Plugins&&Capacitor.Plugins.Preferences}catch(_){return null}},
  async getItem(k){let v=null;try{v=localStorage.getItem(k)}catch(_){}if(v!=null)return v;const P=this._p();if(P){try{const r=await P.get({key:k});if(r&&r.value!=null){try{localStorage.setItem(k,r.value)}catch(_){}return r.value}}catch(_){}}return null},
  async setItem(k,v){try{localStorage.setItem(k,v)}catch(_){}const P=this._p();if(P){try{await P.set({key:k,value:v})}catch(_){}}},
  async removeItem(k){try{localStorage.removeItem(k)}catch(_){}const P=this._p();if(P){try{await P.remove({key:k})}catch(_){}}}
},
sb=supabase.createClient(SBU,SBK,{auth:{storage:authStore,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P={plus:'<path d="M12 5v14M5 12h14"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 7l9 6 9-6"/>',home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',vid:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 9l4 3-4 3z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',l:'<path d="M7 10v11H4V10zM7 10l4-7h1.5l-.8 5H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 19H7"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',back:'<path d="M15 5l-7 7 7 7"/>',chk:'<path d="M5 12.5l4.5 4.5L19 7"/>',send:'<path d="M12 19V5M5 12l7-7 7 7"/>',d:'<path d="M7 14V3H4v11zM7 14l4 7h1.5l-.8-5H19a2 2 0 002-2.3l-1.2-7A2 2 0 0017.8 5H7"/>',c:'<path d="M4 5h16v11H9l-5 4z"/>',r:'<path d="M17 3l4 4-4 4M21 7H8a4 4 0 00-4 4M7 21l-4-4 4-4M3 17h13a4 4 0 004-4"/>',s:'<path d="M6 3h12v18l-6-4-6 4z"/>',tk:'<path d="M4 6h16a1 1 0 011 1v3a2 2 0 000 4v3a1 1 0 01-1 1H4a1 1 0 01-1-1v-3a2 2 0 000-4V7a1 1 0 011-1z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',bell:'<path d="M6 17v-6a6 6 0 0112 0v6l2 2H4z"/><path d="M10 21a2 2 0 004 0"/>',sl:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>',dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',stk:'<path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v8l-6 6H6a2 2 0 01-2-2z"/><path d="M14 20v-4a2 2 0 012-2h6"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/>'};
P.srch='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>';
P.cam='<path d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>';
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[k]}</svg>`;
let me=null,tab=0,mode="in",cmode="p",io=null,ptab=0,lastErr="",cache={},pc={},vmap={},chat=null,rtc=null,rec=null,csig=new Map(),tiersC=null,isMod=false,pmap={},cmeta={},rmap={},rpt=null;
const T=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(T.h);T.h=setTimeout(()=>t.classList.remove("on"),2800)};
const er=(m,ok)=>{const e=$("#er");if(e){e.className="er"+(ok?" ok":"");e.textContent=m}};
const ERR=e=>{const m=(e&&e.message)||"";if(/Invalid login/i.test(m))return"Email o contraseña incorrectos.";if(/already registered/i.test(m))return"Ese email ya tiene una cuenta.";if(/not confirmed/i.test(m))return"Confirma tu email primero (revisa tu correo).";if(/underage/.test(m))return"Debes tener 16 años o más para registrarte.";if(e&&e.code==="23505")return"Ese nombre de usuario ya está en uso.";if(e&&e.code==="23514")return"Usuario inválido: 3 a 20 caracteres, con letras, números, punto, guion o guion bajo.";if(/Failed to fetch|NetworkError|Load failed|network request failed/i.test(m))return"Sin conexión. Revisa tu internet e inténtalo de nuevo.";if(/rate_limit/.test(m))return"Estás haciendo eso muy rápido. Espera un momento y vuelve a intentar.";if(/spam_repeat/.test(m))return"Ya enviaste ese mismo texto varias veces. Espera un poco.";if(/blocked_word/.test(m))return"Tu texto tiene palabras que no están permitidas en tika.";if(/no_tickets/.test(m))return"No te quedan tickets de ese tipo. Compra más con el botón de ticket de arriba.";if(/own_post/.test(m))return"No puedes donar a tu propia publicación.";if(/post_not_found/.test(m))return"No se encontró la publicación.";if(/test_off/.test(m))return"Las compras de prueba están desactivadas.";if(/list_hidden/.test(m))return"Esta persona no muestra esa lista.";if(/row-level security/i.test(m))return"No tienes permiso para hacer eso. Si tu cuenta fue suspendida, escribe a soporte desde Ajustes.";return m||"Ocurrió un error. Intenta de nuevo."};
const LG=()=>(window.I18N&&I18N.lang)||"es",langBtn=()=>`<button class="lnk" data-lang="${LG()==="en"?"es":"en"}" translate="no">${LG()==="en"?"Español":"English"}</button>`;
const rel=d=>{const s=(Date.now()-new Date(d))/1e3,f=new Intl.RelativeTimeFormat(LG()==="en"?"en":"es",{numeric:"auto"});if(s<60)return LG()==="en"?"now":"ahora";if(s<3600)return f.format(-Math.floor(s/60),"minute");if(s<86400)return f.format(-Math.floor(s/3600),"hour");if(s<604800)return f.format(-Math.floor(s/86400),"day");return new Date(d).toLocaleDateString(LG()==="en"?"en-US":"es-AR",{day:"numeric",month:"short",year:"numeric"})};
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const SITE="https://tikaaa.com/";
const redir=()=>NATIVE?SITE:location.origin+location.pathname;

/* ---------- Ingreso y registro ---------- */
function authView(){pre="";stopMail();$("#app").innerHTML=`<div class="auth"><h1>tika</h1><div class="seg"><button data-m="in" class="${mode==="in"?"on":""}">Ingresar</button><button data-m="up" class="${mode==="up"?"on":""}">Crear cuenta</button></div><input id="em" type="email" placeholder="Email" autocomplete="email"><input id="pw" type="password" placeholder="Contraseña (mínimo 8)" autocomplete="${mode==="in"?"current-password":"new-password"}">${mode==="up"?'<small class="u">Al crear tu cuenta aceptas los <button class="tg" data-set="terms">términos y condiciones</button> y la <button class="tg" data-set="privacy">política de privacidad</button>.</small>':""}<div id="cf"></div><p class="er" id="er"></p><button class="btn" id="go">${mode==="in"?"Ingresar":"Crear cuenta"}</button>${GOOGLE_LOGIN?'<button class="btn ghost" id="gg">Continuar con Google</button>':""}${mode==="in"?'<button class="lnk" id="fg">Olvidé mi contraseña</button>':""}${langBtn()}</div>`;initCaptcha()}
async function doAuth(){const email=$("#em").value.trim(),password=$("#pw").value;if(!email||password.length<8)return er("Escribe tu email y una contraseña de al menos 8 caracteres.");if(TURNSTILE_KEY&&!capTok)return er("Completa la verificación de seguridad.");
  if(mode==="in"){const{error}=await sb.auth.signInWithPassword({email,password,options:capOpt()});capReset();if(error)er(ERR(error));return}
  const{data,error}=await sb.auth.signUp({email,password,options:{emailRedirectTo:redir(),...capOpt()}});capReset();
  if(error)return er(ERR(error));if(data.user&&Array.isArray(data.user.identities)&&!data.user.identities.length)return er("Ese email ya tiene una cuenta. Ingresa o recupera tu contraseña.");
  if(!data.session)return mailView(email,password);welcomeShow=true}
async function forgot(){const email=$("#em").value.trim();if(!email)return er("Escribe tu email arriba.");if(TURNSTILE_KEY&&!capTok)return er("Completa la verificación de seguridad.");const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:redir(),...capOpt()});capReset();error?er(ERR(error)):recSentView(email)}
/* ---------- Correo, códigos y contraseña nueva (v19) ---------- */
const codeBox=()=>`<details class="cdb"><summary>¿No te abrió la app? Usa el código</summary><p class="u" style="margin:8px 0 0">Escribe aquí el código de 6 dígitos que viene en el correo.</p><input id="cd" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="Código"><button class="btn ghost" id="cdo">Confirmar código</button></details>`;
function stopMail(){clearInterval(mailT);mailT=null;mailCtx=null;document.removeEventListener("visibilitychange",mailVis)}
function mailVis(){if(!document.hidden)mailTry()}
async function mailTry(){const c=mailCtx;if(!c||c.busy||TURNSTILE_KEY||document.hidden)return;c.busy=true;const prev=welcomeShow;welcomeShow=true;
  try{const{error}=await sb.auth.signInWithPassword({email:c.email,password:c.pw});if(error)welcomeShow=prev;else stopMail()}catch(e){welcomeShow=prev}
  if(mailCtx)c.busy=false}
function mailView(email,pw){stopMail();pre="";mailCtx={email,pw,busy:false};codeCtx={email,type:"signup"};
  $("#app").innerHTML=`<div class="auth wel"><div class="bigic">${ic("mail")}</div><h1 style="font-size:28px">Revisa tu correo</h1><p class="u" style="margin:0">Te enviamos un correo a:</p><b>${esc(email)}</b><p class="u" style="margin:0">${TURNSTILE_KEY?"Ábrelo para confirmar tu cuenta. Si no entras solo, ingresa con tu email y contraseña.":"Ábrelo para confirmar tu cuenta y vuelve a tika: entrarás solo."}</p><small class="u">Si no lo ves, mira en Spam o Promociones.</small><div id="cf"></div><button class="btn" id="mre">Reenviar correo</button>${codeBox()}<p class="er" id="er"></p><button class="lnk" id="mbk">Usar otro email</button></div>`;
  mailT=setInterval(mailTry,15000);document.addEventListener("visibilitychange",mailVis);initCaptcha()}
function recSentView(email){stopMail();pre="";codeCtx={email,type:"recovery"};
  $("#app").innerHTML=`<div class="auth wel"><div class="bigic">${ic("mail")}</div><h1 style="font-size:28px">Revisa tu correo</h1><p class="u" style="margin:0">Te enviamos un correo a:</p><b>${esc(email)}</b><p class="u" style="margin:0">Ábrelo para crear tu nueva contraseña.</p>${codeBox()}<p class="er" id="er"></p><button class="lnk" id="mbk">Volver</button></div>`}
async function resendMail(){const c=mailCtx,b=$("#mre");if(!c||!b||b.disabled)return;if(TURNSTILE_KEY&&!capTok)return er("Completa la verificación de seguridad.");b.disabled=true;
  const{error}=await sb.auth.resend({type:"signup",email:c.email,options:{emailRedirectTo:redir(),...capOpt()}});capReset();er(error?ERR(error):"Listo, te enviamos otro correo.",!error);
  let s=30;b.textContent=`Reenviar correo (${s})`;const iv=setInterval(()=>{const x=$("#mre");if(!x){clearInterval(iv);return}s--;if(s<=0){x.disabled=false;x.textContent="Reenviar correo";clearInterval(iv)}else x.textContent=`Reenviar correo (${s})`},1000)}
async function verifyCode(){const c=codeCtx,i=$("#cd");if(!c||!i)return;const token=i.value.replace(/\s/g,"");if(token.length<6)return er("Escribe el código de 6 dígitos del correo.");
  const b=$("#cdo");b.disabled=true;const sg=c.type==="signup",prev=welcomeShow;if(sg)welcomeShow=true;else recMode=true;
  const{error}=await sb.auth.verifyOtp({email:c.email,token,type:c.type});
  if(error){b.disabled=false;if(sg)welcomeShow=prev;else recMode=false;return er(/expired|invalid/i.test(error.message||"")?"Código incorrecto o vencido. Pide uno nuevo.":ERR(error))}
  stopMail();codeCtx=null;route()}
function recView(){pre="rec";$("#app").innerHTML=`<div class="auth"><h1>tika</h1><b style="text-align:center;font-size:20px">Crea tu nueva contraseña</b><p class="u" style="margin:0;text-align:center">Escríbela dos veces para confirmar.</p><input id="pw" type="password" placeholder="Nueva contraseña (mínimo 8)" autocomplete="new-password"><input id="pw2" type="password" placeholder="Repite la nueva contraseña" autocomplete="new-password"><p class="er" id="er"></p><button class="btn" id="nr">Guardar contraseña</button></div>`}
async function newPass(){const password=$("#pw").value,p2=$("#pw2").value;if(password.length<8)return er("Mínimo 8 caracteres.");if(password!==p2)return er("Las contraseñas no coinciden.");
  const b=$("#nr");b.disabled=true;const{error}=await sb.auth.updateUser({password});if(error){b.disabled=false;return er(ERR(error))}recMode=false;passDone()}
function passDone(){pre="rec";$("#app").innerHTML=`<div class="auth wel"><div class="okc">${ic("chk")}</div><h1>¡Listo!</h1><p class="wp">Tu contraseña se cambió correctamente.</p><button class="btn" id="wgo2">Continuar</button></div>`}
function welcomeView(){pre="welcome";stopMail();$("#app").innerHTML=`<div class="auth wel"><div class="okc">${ic("chk")}</div><h1>¡Cuenta creada!</h1><b class="wt">Tu cuenta se creó correctamente</b><p class="wp">Te damos la bienvenida a tika. Comparte lo que te gusta, descubre videos y charla con tu gente. Este es tu lugar.</p><button class="btn" id="wgo">Continuar</button></div>`}

/* ---------- Crear perfil (usuario único y edad mínima se validan en el servidor) ---------- */
function setupView(){pre="setup";setupF=null;$("#app").innerHTML=`<div class="auth"><h1>tika</h1><b style="text-align:center;font-size:20px">Configura tu perfil</b><p class="u" style="margin:0;text-align:center">Así te verán los demás. Podrás cambiarlo cuando quieras.</p><div class="epav"><button type="button" class="avb" id="sap" aria-label="Elegir foto de perfil"><span class="av big" style="background:var(--line);color:var(--mute)">${ic("user")}</span><span class="cam">${ic("img")}</span></button><button type="button" class="lnk2" id="sap2">Añadir foto (opcional)</button><input id="saf" type="file" accept="image/*" hidden></div><input id="sn" maxlength="30" placeholder="Tu nombre"><input id="su" maxlength="20" placeholder="Nombre de usuario" autocapitalize="none"><small id="sa" class="u"></small><label class="u">Fecha de nacimiento (mínimo 16 años)</label><input id="sb" type="date"><small class="u">Al crear tu perfil aceptas las <button class="tg" data-set="rules">normas de la comunidad</button>.</small><p class="er" id="er"></p><button class="btn" id="cs">Crear perfil</button><button class="lnk" id="lo">Cerrar sesión</button></div>`;
  let h;$("#su").addEventListener("input",()=>{clearTimeout(h);h=setTimeout(async()=>{const u=$("#su").value.trim();if(!u)return $("#sa").textContent="";const{data}=await sb.rpc("username_available",{u});$("#sa").textContent=data?"Disponible":"No disponible o inválido"},350)})}
document.addEventListener("change",async e=>{const i=e.target;if(!i||i.id!=="saf")return;const f=i.files&&i.files[0];i.value="";if(!f)return;let bl;try{bl=await cropPhoto(f)}catch(x){return er(x.message)}if(!bl)return;setupF=bl;const a=$("#sap .av");if(a){const im=document.createElement("img");im.className="av big";im.alt="";im.src=URL.createObjectURL(bl);a.replaceWith(im)}});
async function doSetup(){const n=$("#sn").value.trim(),u=$("#su").value.trim(),b=$("#sb").value;if(!n||!u||!b)return er("Completa todos los campos.");const bt=$("#cs");bt.disabled=true;
  const{error}=await sb.rpc("create_profile",{p_username:u,p_name:n,p_birth:b});if(error){bt.disabled=false;return er(ERR(error))}
  let pe=false;if(setupF){try{const{data:{session}}=await sb.auth.getSession();await avatarUpload(session.user.id,setupF)}catch(e){pe=true}setupF=null}
  await route();T(pe?"Perfil creado. No se pudo subir la foto: ponla desde Editar perfil.":"¡Bienvenido a tika!")}

/* ---------- Estructura principal ---------- */
async function route(){try{await route0()}catch(e){fatalView(ERR(e)||String(e))}}
async function route0(){const{data:{session}}=await sb.auth.getSession();if(recMode&&session)return recView();if(!session){me=null;keep={};RPp=null;authView();if(linkErr){linkErr=false;er("El enlace venció o ya se usó. Si ya confirmaste tu correo, ingresa con tu email y contraseña. Si olvidaste la contraseña, pide un enlace nuevo.")}return}
  me={id:session.user.id};
  const[{data,error},,okc]=await Promise.all([sb.from("profiles").select("*").eq("id",session.user.id).maybeSingle(),loadFollows().catch(()=>{}),hasConsent(),loadCfg(),frameCheck()]);
  if(error){me=null;return fatalView(ERR(error))}
  if(!data){me=null;return welcomeShow?welcomeView():setupView()}me=data;pre="";welcomeShow=false;document.documentElement.dataset.theme=me.theme;if(!okc){consentView();return}shell();pendCheck();await show(tab);rt();openHash();sb.rpc("is_moderator").then(r=>{isMod=!!r.data})}
function shell(){$("#app").innerHTML=`<header><button class="ib pri" id="bc" aria-label="Crear">${ic("plus")}</button><h1>tika</h1><div class="hr"><button class="ib" id="bd" aria-label="Tickets">${ic("tk")}</button><button class="ib" id="bm" aria-label="Mensajes">${ic("mail")}<span class="dot" hidden></span></button><button class="ib" id="bn" aria-label="Notificaciones" hidden>${ic("bell")}<span class="dot" hidden></span></button><button class="ib" id="bs" aria-label="Ajustes" hidden>${ic("sl")}</button></div></header><main id="mn"></main><nav><span id="ni"></span><button data-t="0">${ic("home")}Inicio</button><button data-t="1">${ic("vid")}Videos</button><button data-t="2">${ic("user")}Perfil</button></nav>`;setTimeout(()=>{if(me)fetchInbox().catch(()=>{})},1500)}
async function show0(n){if(tab===1)vReset();curProf=null;flushViews();const dr=n-tab;if(!(dr&&stash(tab)))pgo&&pgo.disconnect();tab=n;$("#ni").style.transform=`translateX(${n*100}%)`;bdot();const pf=n===2;$("#bm").hidden=pf;$("#bn").hidden=!pf;$("#bs").hidden=!pf;document.querySelectorAll("nav button").forEach((b,i)=>b.setAttribute("aria-current",i===n));const m=$("#mn");m.className=n===1?"reels":"";const kp=dr?takeKeep(n):null;if(kp){m.replaceChildren(kp.fr);m.scrollTop=kp.top;pgo=kp.pg;slide(m,dr);if(n===0)prefetchReels();return}
  m.innerHTML=cache[n]&&n!==1?cache[n]:skel(n);if(dr)slide(m,dr);
  try{if(n===0)await feed();if(n===1)await reels();if(n===2)await prof()}catch(e){const mm=$("#mn");if(mm)mm.innerHTML=`<div class="empty"><b>No se pudo cargar</b>${esc(ERR(e)||String(e))}<br><button class="btn" data-rt="1">Reintentar</button></div>`}}

/* ---------- Datos ---------- */
const UC=new Map();
async function profMap(ids){ids=[...new Set((ids||[]).filter(Boolean))];if(!ids.length)return{};const out={},now=Date.now(),need=[];
  for(const i of ids){if(me&&i===me.id){out[i]=me;continue}const c=UC.get(i);if(c&&now-c.t<300000)out[i]=c.u;else need.push(i)}
  if(need.length){const{data}=await sb.from("profiles").select("id,username,display_name,avatar_path").in("id",need);(data||[]).forEach(x=>{UC.set(x.id,{u:x,t:now});out[x.id]=x})}
  return out}
async function fetchPosts(f){try{return await fetchPosts0(f)}catch(e){lastErr=ERR(e);return null}}
const sig=new Map();
async function signed(paths){const now=Date.now(),ok=p=>{const x=sig.get(p);return x&&x.exp>now+300000},need=paths.filter(p=>!ok(p));
  if(need.length){const{data}=await sb.storage.from("media").createSignedUrls(need,3600);(data||[]).forEach(x=>x.signedUrl&&sig.set(x.path,{u:x.signedUrl,exp:now+3600000}))}
  return p=>{const x=sig.get(p);return x&&x.u}}
const PAGE=30;let pgo=null;
async function fetchPosts0(f){const{data,error}=await f(sb.from("posts").select("id,author,kind,body,media_path,thumb_path,created_at,edited_at,reply_to"+(FRAME_OK?",frame":"")).order("created_at",{ascending:false}).limit(PAGE));
  if(error){lastErr=ERR(error);return null}const ids=data.map(p=>p.id);if(!ids.length)return[];
  const paths=[...new Set(data.flatMap(p=>[p.media_path,p.thumb_path]).filter(Boolean))],mine=t=>sb.from(t).select(t==="reactions"?"post_id,kind":"post_id").eq("user_id",me.id).in("post_id",ids);
  const[pm,c,r,rp,sv,url,qm]=await Promise.all([profMap(data.map(p=>p.author)),sb.from("post_counts").select("*").in("post_id",ids),mine("reactions"),mine("reposts"),mine("saves"),signed(paths),quotedMap(data)]);
  const ex=await sb.from("posts").select("id,extra").in("id",ids),em=Object.fromEntries((ex.data||[]).filter(x=>x.extra&&x.extra.length).map(x=>[x.id,x.extra])),eu=await signed(Object.values(em).flat());
  const rps=new Set((rp.data||[]).map(x=>x.post_id)),svs=new Set((sv.data||[]).map(x=>x.post_id)),cm=Object.fromEntries((c.data||[]).map(x=>[x.post_id,x])),rm=Object.fromEntries((r.data||[]).map(x=>[x.post_id,x.kind]));
  return data.map(p=>({...p,profiles:pm[p.author]||{},c:cm[p.id]||{},mine:rm[p.id],rp:rps.has(p.id),sv:svs.has(p.id),extra:em[p.id],urls:em[p.id]?[url(p.media_path),...em[p.id].map(eu)]:null,url:url(p.media_path),thumb:url(p.thumb_path),rq:qm[p.reply_to]}))}
const avUrl=p=>{let u=sb.storage.from("avatars").getPublicUrl(p).data.publicUrl;if(avBust&&me&&p===me.avatar_path&&u.indexOf("?")<0)u+="?v="+avBust;return u};
const GR=["#FF4D6A,#FFB36B","#2F6BDB,#8FD3FF","#10B5A0,#9BE7A5","#F5A524,#FF6B6B","#E8590C,#FFD166"];
const ava=(u,big)=>{const n=u.display_name||"?",c="av"+(big?" big":"");return u.avatar_path?`<img class="${c}" src="${esc(avUrl(u.avatar_path))}" alt="" loading="lazy" decoding="async">`:`<span class="${c}" style="background:linear-gradient(135deg,${GR[(n.charCodeAt(0)+n.length)%GR.length]})">${esc(n[0])}</span>`};
const AM={like:["l","likes","Me gusta"],dislike:["d","dislikes","No me gusta"],comment:["c","comments","Comentarios"],repost:["r","reposts","Repostear"],save:["s",null,"Guardar"],send:["send",null,"Enviar"],ticket:["tk","tickets","Donar ticket"]};
const act=(p,k)=>{const[i,n,a]=AM[k],on=k==="repost"?p.rp:k==="save"?p.sv:p.mine===k;return `<button data-r="${k}" data-p="${p.id}" class="${on?"on":""}" aria-label="${a}">${ic(i)}${n?Number(p.c[n]||0):""}</button>`};
const fmt=t=>esc(t).replace(/(^|[^\p{L}\p{N}_&])#([\p{L}\p{N}_]{2,30})/gu,'$1<button class="tg" data-s="#$2">#$2</button>').replace(/(^|[^\w@])@([A-Za-z0-9_-][A-Za-z0-9._-]{1,18}[A-Za-z0-9_-])/g,'$1<button class="tg" data-un="$2">@$2</button>');
const errV=()=>`<div class="empty"><b>No se pudo cargar</b>${esc(lastErr)}<br><br><button class="btn" data-rt="1">Reintentar</button></div>`;
const list=(l,e)=>l===null?errV():l.length?l.map(card).join(""):`<div class="empty">${e}</div>`;
const head=(u,s)=>`<div class="pfh">${ava(u,1)}<div class="stats"><div><b>${s.posts||0}</b><small>publicaciones</small></div><button class="stb" data-fl="followers" data-fu="${u.id}"><b>${s.followers||0}</b><small>seguidores</small></button><button class="stb" data-fl="following" data-fu="${u.id}"><b>${s.following||0}</b><small>seguidos</small></button></div></div>`;
const fbtn=(id,u)=>id===me.id||fmap[id]?"":`<button class="fb" data-f="${id}" data-pv="${u&&u.is_private?1:0}" data-st="">Seguir</button>`;
async function loadFollows(){const{data}=await sb.from("follows").select("following,status").eq("follower",me.id);fmap={};(data||[]).forEach(r=>fmap[r.following]=r.status)}
function card(p){if(p.isRep)return repCard(p);pmap[p.id]=p;const u=p.profiles||{},av=ava(u);
  const fa=p.frame&&FAR[p.frame.ar]?p.frame:null,md=!p.url?"":isVid(p)?(fa?`<div class="fr" style="aspect-ratio:${FAR[fa.ar]}"><video class="fm" src="${p.url}" poster="${p.thumb||""}" controls playsinline preload="none" style="object-fit:${fa.fit==="contain"?"contain":"cover"}"></video></div>`:`<video class="ph v" src="${p.url}" poster="${p.thumb||""}" controls playsinline preload="none"></video>`):(fa?`<button class="lbb fr" data-lb="${p.id}" aria-label="Ver foto" style="aspect-ratio:${FAR[fa.ar]}"><img class="fm" src="${p.url}" alt="" loading="lazy" decoding="async" style="${frT(fa)}"></button>`:`<button class="lbb" data-lb="${p.id}" aria-label="Ver foto"><img class="ph" src="${p.url}" alt="" loading="lazy" decoding="async"></button>`);
  const car=p.urls&&!isVid(p)?`<div style="position:relative"><div class="car" style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory">${p.urls.map((x,n)=>`<button class="lbb" data-lb="${p.id}" data-n="${n}" aria-label="Ver foto" style="flex:0 0 100%;scroll-snap-align:start"><img src="${x}" alt="" loading="lazy" decoding="async" style="width:100%;aspect-ratio:4/5;object-fit:cover"></button>`).join("")}</div><span style="position:absolute;top:8px;right:8px;background:#0009;color:#fff;border-radius:12px;padding:2px 8px;font-size:12px">1/${p.urls.length}</span></div>`:"";
  const big=p.url&&isVid(p)?`<button class="btn ghost" data-vbig="${p.id}">⤢ Ver en grande</button>`:"";
  return `<article class="post" data-pid="${p.id}" data-a="${p.author}"><div class="who"><button class="wb" data-u="${p.author}">${av}<b>${esc(u.display_name)}</b></button>${fbtn(p.author,u)}<small>${rel(p.created_at)}${p.edited_at?" · editado":""}</small><button class="mb" data-pm="${p.id}" aria-label="Más opciones">${ic("dots")}</button></div>${p.body?`<p>${fmt(p.body)}</p>`:""}${car||md}${big}${qbox(p)}<div class="acts">${["like","dislike","comment","repost","send","ticket"].filter(k=>k!=="ticket"||p.author!==me.id).map(k=>act(p,k)).join("")}</div></article>`}
const FSEP='<h3 class="ng">Más publicaciones</h3>';
async function feedPage(st){const out=[];
  while(out.length<PAGE&&st.ph<=2){
    const{data,error}=await sb.rpc("feed_page",{p_phase:st.ph,p_before:st.before,p_limit:PAGE});
    if(error){lastErr=ERR(error);return out.length?out:null}
    const ids=data||[];if(!ids.length){st.ph++;st.before=null;continue}
    const l=await fetchPosts(q=>q.in("id",ids));if(!l)return out.length?out:null;
    if(!l.length){st.ph++;st.before=null;continue}
    l.forEach(p=>{p._ph=st.ph});out.push(...l);st.before=l[l.length-1].created_at;
    if(ids.length<PAGE){st.ph++;st.before=null}}
  return out}
function feedRender(l,st){let h="";for(const p of l){if(p._ph===2&&!st.sep&&st.had){h+=FSEP;st.sep=1}if(p._ph===1)st.had=1;h+=card(p)}return h}
function feedMore(host,st){pgo&&pgo.disconnect();pgo=null;if(!host||st.ph>2)return;const sn=document.createElement("div");sn.className="more";host.appendChild(sn);let busy=false;
  const ob=new IntersectionObserver(async es=>{if(busy||!es[0].isIntersecting)return;busy=true;const l=await feedPage(st);if(!document.body.contains(sn)){busy=false;return}
    if(l&&l.length)sn.insertAdjacentHTML("beforebegin",feedRender(nm(l),st));watch(host);
    if(st.ph>2||!l){ob.disconnect();sn.remove();return}
    busy=false},{rootMargin:"400px"});pgo=ob;ob.observe(sn)}
const homeTop=()=>`<div class="sb"><button class="srchb" id="sq" aria-label="Buscar">${ic("srch")}<span>Buscar personas, #hashtags y publicaciones</span></button></div><div class="seg ht"><button data-ht="0" class="${htab===0?"on":""}">Para ti</button><button data-ht="1" class="${htab===1?"on":""}">Siguiendo</button></div><div id="tr"></div><div id="sg"></div>`;
function bindQ(){}
async function feed(){return htab===1?feedFollow():feedFyp()}
async function feedFollow(){await loadFollows();const ids=Object.keys(fmap).filter(k=>fmap[k]==="accepted"),get=b=>fetchPosts(q=>{q=q.in("author",ids);return b?q.lt("created_at",b):q}),l=ids.length?await get():[];if(tab!==0||htab!==1)return;
  $("#mn").innerHTML=`${homeTop()}<div id="fd">${l===null?errV():l.length?l.map(card).join(""):'<div class="empty"><b>Seguí gente para ver lo que suben</b></div><div id="sg"></div>'}</div>`;bindQ();cache[0]=null;sugg();watch($("#mn"));
  let last=l&&l.length&&l[l.length-1].created_at;if(!last)return;const fd=$("#fd"),b=document.createElement("button");b.className="btn ghost";b.textContent="Ver más";fd.appendChild(b);
  b.onclick=async()=>{b.disabled=true;const m=await get(last);b.disabled=false;if(!m)return T("No se pudo cargar");if(!m.length)return b.remove();last=m[m.length-1].created_at;b.insertAdjacentHTML("beforebegin",m.map(card).join(""));watch($("#mn"))}}
async function feedFyp(){const st={seed:Math.random().toString(36).slice(2,8),off:0,end:false},l=await fypPage(st,null);if(tab!==0||htab!==0)return;const E="<b>Todavía no hay nada para ti</b>Mira la pestaña Siguiendo o vuelve más tarde.";
  $("#mn").innerHTML=`${homeTop()}<div id="fd">${l===null?errV():l.length?l.map(card).join(""):`<div class="empty">${E}</div>`}</div>`;bindQ();cache[0]=$("#mn").innerHTML;fypMore($("#fd"),st,null,x=>x.map(card).join(""),()=>watch($("#fd")));sugg();trend();watch($("#mn"));prefetchReels();setTimeout(prefetchProf,2500)}
async function search(t){if(!t)return feed();const k=t.replace(/[%,()*\\]/g,""),isH=k[0]==="#",n=k.replace(/^[@#]/,""),tag=n.replace(/[^\p{L}\p{N}_]/gu,"");if(!n)return;
  pgo&&pgo.disconnect();const sg=$("#sg");if(sg)sg.innerHTML="";
  const qp=isH?Promise.resolve({data:[]}):sb.from("profiles").select("id,username,display_name,avatar_path").or(`username.ilike.%${n}%,display_name.ilike.%${n}%`).limit(8);
  const qs=async()=>{if(isH&&tag){const l=await fetchPosts(q=>q.filter("body","imatch",`(^|[^[:alnum:]_])#${tag}($|[^[:alnum:]_])`));if(l!==null)return nm(l)}return nm(await fetchPosts(q=>q.ilike("body",`%${k}%`)))};
  const[pp,l]=await Promise.all([qp,qs()]),qi=$("#q");if(!$("#fd")||(qi&&qi.value.trim()!==t))return;
  const P2=pp.data||[];$("#fd").innerHTML=`${P2.length?'<h3 class="ng">Personas</h3>'+P2.map(u=>`<button class="row" data-u="${u.id}">${ava(u)}<span><b>${esc(u.display_name)}</b> <span class="u">@${esc(u.username)}</span></span></button>`).join(""):""}<h3 class="ng">Publicaciones</h3>${list(l,"<b>Sin resultados</b>")}`}
const reelHtml=p=>`<section class="vid" data-pid="${p.id}" data-a="${p.author}"><video src="${p.url}" poster="${p.thumb||""}" loop playsinline preload="none"${p.frame?` style="${frT(p.frame)}"`:""}></video><div class="vbar"><i></i></div><div class="vspd"></div><div class="vcap"><div class="vwho"><button class="wb" data-u="${p.author}">${ava(p.profiles||{})}<b>${esc((p.profiles||{}).display_name||(p.profiles||{}).username||"")}</b></button>${fbtn(p.author,p.profiles||{})}</div><p>${esc(p.body)}</p></div><div class="vside">${["like","dislike","comment","send","repost","ticket"].filter(k=>k!=="ticket"||p.author!==me.id).map(k=>act(p,k)).join("")}<button data-pm="${p.id}" aria-label="Más opciones">${ic("dots")}</button></div></section>`;
async function reels(){let st=null,l=null,fyp=true,l0=null;const pre=await takeReels();
  if(pre){st=pre.st;l=nm(pre.l)}else{st={seed:Math.random().toString(36).slice(2,8),off:0,end:false};l=await fypPage(st,"video")}
  if(!l||!l.length){fyp=false;l0=await fetchPosts(q=>q.eq("kind","video"));l=nm(l0)}
  if(reelFirst){const rid=reelFirst;reelFirst=null;const f1=nm(await fetchPosts(q=>q.eq("id",rid)));if(f1&&f1.length)l=[f1[0],...(l||[]).filter(x=>x.id!==rid)]}
  if(tab!==1)return;const m=$("#mn");
  if(l===null){m.className="";m.innerHTML=errV();return}if(!l.length){m.className="";m.innerHTML='<div class="empty"><b>Todavía no hay videos</b>Toca + y elige Video para subir el primero.</div>';return}
  l.forEach(p=>pmap[p.id]=p);m.innerHTML=l.map(reelHtml).join("");if(!m._tb){m._tb=1;m.addEventListener("timeupdate",vProg,true)}
  io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector("video");if(e.isIntersecting){v.preload="auto";const nx=e.target.nextElementSibling,nv=nx&&nx.querySelector("video");if(nv&&nv.preload==="none")nv.preload="metadata"}if(e.isIntersecting)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});else{v.pause();try{v.currentTime=0;v.playbackRate=1}catch(_){}e.target.classList.remove("fast");const bi=e.target.querySelector(".vbar i");if(bi)bi.style.width="0"}}),{threshold:.6});
  const again=()=>{m.querySelectorAll(".vid").forEach(e=>io.observe(e));watch(m)};again();
  const rd=x=>{x.forEach(p=>pmap[p.id]=p);return x.map(reelHtml).join("")};
  if(fyp)fypMore(m,st,"video",rd,again);else pager(m,q=>q.eq("kind","video"),l0,rd,again)}
/* videos verticales: barra de avance, 2× al mantener, y empezar de cero al dejar de verlos */
function vReset(){document.querySelectorAll(".vid video").forEach(v=>{try{v.pause();v.currentTime=0;v.playbackRate=1}catch(_){}});document.querySelectorAll(".vid.fast").forEach(s=>s.classList.remove("fast"))}
function vProg(e){const v=e.target;if(!v||v.tagName!=="VIDEO"||!v.duration)return;const i=v.parentElement&&v.parentElement.querySelector(".vbar i");if(!i)return;const r=v.currentTime/v.duration;i.style.transition=r<.08?"none":"";i.style.width=(r*100).toFixed(2)+"%"}
let spT=null,spZ=null,spOn=false;
function spStop(){clearTimeout(spT);spT=null;if(spZ){const s=spZ.parentElement,v=s&&s.querySelector("video");if(v)v.playbackRate=1;if(s)s.classList.remove("fast")}spZ=null;spOn=false}
document.addEventListener("pointerdown",e=>{const z=e.target.closest&&e.target.closest(".vspd");if(!z)return;const s=z.parentElement,v=s.querySelector("video");if(!v)return;spStop();spZ=z;
  spT=setTimeout(()=>{spT=null;spOn=true;v.playbackRate=2;s.classList.add("fast");try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}},1000)},{passive:true});
document.addEventListener("pointerup",()=>{if(!spZ)return;const z=spZ,tap=!!spT&&!spOn;spStop();if(tap){const v=z.parentElement.querySelector("video");if(v){if(v.paused)v.play().catch(()=>{});else v.pause()}}},{passive:true});
document.addEventListener("pointercancel",spStop,{passive:true});
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest(".vspd"))e.preventDefault()});
document.addEventListener("visibilitychange",()=>{if(document.hidden)return vReset();if(tab!==1||$("#sh"))return;const m=$("#mn");if(!m)return;const s=m.querySelectorAll(".vid")[Math.round(m.scrollTop/Math.max(1,m.clientHeight))],v=s&&s.querySelector("video");if(v)v.play().catch(()=>{})});
async function myList(){if(ptab<2){const l=await fetchPosts(q=>q.eq("author",me.id).eq("kind",ptab?"video":"post"));if(ptab===0&&l&&me.replies_as_posts)return mergeRep(l,await repliesAsPosts(me.id));return l}const{data}=await sb.from(ptab===3?"saves":"reposts").select("post_id").eq("user_id",me.id),ids=(data||[]).map(x=>x.post_id);return ids.length?fetchPosts(q=>q.in("id",ids)):[]}
const profLoad=()=>Promise.all([sb.from("profile_stats").select("*").eq("profile_id",me.id).maybeSingle(),myList(),sb.from("follows").select("follower",{count:"exact",head:true}).eq("following",me.id).eq("status","pending")]);
let profPre=null;
function prefetchProf(){if(!me)return;if(profPre&&profPre.ref===cache&&Date.now()-profPre.at<90000)return;const x={k:ptab,ref:cache,at:Date.now(),p:profLoad()};profPre=x;x.p.catch(()=>{if(profPre===x)profPre=null})}
async function prof(){const k=ptab,pp=profPre&&profPre.k===k&&profPre.ref===cache&&Date.now()-profPre.at<90000?profPre.p:null;profPre=null;const[st,l,rq]=await(pp?pp.catch(profLoad):profLoad()),n=rq.count||0;if(tab!==2||ptab!==k)return;
  $("#mn").innerHTML=`${head(me,st.data||{})}<div class="pfb"><h2>${esc(me.display_name)}</h2><span class="u">@${esc(me.username)}${me.is_private?" · cuenta privada":""}</span><p>${fmt(me.bio)}</p><div><button class="btn ghost" id="ep">Editar perfil</button><button class="btn ghost" id="shp">Compartir perfil</button>${n?`<button class="btn" id="rq">Solicitudes (${n})</button>`:""}</div></div><div class="seg pt" style="--i:${ptab}">${["Posts","Videos","Reposts","Guardados"].map((x,i)=>`<button data-pt="${i}" class="${i===ptab?"on":""}">${x}</button>`).join("")}</div><div id="pl">${pc[k]=plHtml(l,k)}</div>`;cache[2]=$("#mn").innerHTML}
const vgrid=l=>(l.forEach(p=>vmap[p.id]=p),`<div class="vg">${l.map((p,i)=>`<button class="vt" data-vp="${p.id}" aria-label="Ver video" style="animation-delay:${Math.min(i,8)*35}ms"><img src="${p.thumb||""}" alt="" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover"><span class="vc">${ic("l")}${Number((p.c||{}).likes||0)}</span></button>`).join("")}</div>`);
const plHtml=(l,k)=>k===1&&l&&l.length?vgrid(l):`${k===3?'<p class="u" style="padding:0 16px">Solo tú ves tus guardados.</p>':""}${list(l,k===1?"<b>Todavía no hay videos</b>Toca + y elige Video.":"<b>Nada por aquí</b>")}`;
async function loadPl(){const k=ptab,l=await myList();pc[k]=plHtml(l,k);if(ptab===k&&tab===2&&$("#pl")){$("#pl").innerHTML=pc[k];cache[2]=$("#mn").innerHTML}}
function setPt(n){const o=ptab;ptab=n;$(".seg.pt").style.setProperty("--i",n);document.querySelectorAll("[data-pt]").forEach(b=>b.classList.toggle("on",+b.dataset.pt===n));$("#pl").innerHTML=pc[n]||'<div class="empty">Cargando…</div>';slide($("#pl"),n-o);return loadPl()}
let optab=0,opc={},opCtx=null;
const opTabs=i=>`<div class="ptabs" style="--i:${i}">${[["grid","Publicaciones"],["vid","Videos"],["r","Reposts"]].map(([k,a],n)=>`<button data-op="${n}" class="${n===i?"on":""}" aria-label="${a}">${ic(k)}</button>`).join("")}</div>`;
const opHtml=(l,k)=>l===null?errV():k===1&&l.length?vgrid(l):list(l,k===1?"<b>Sin videos</b>":k===2?"<b>Sin reposts</b>":"<b>Sin publicaciones</b>");
async function opList(id,k){const c=opCtx;if(!c||!c.ok)return[];
  if(k===1)return fetchPosts(q=>q.eq("author",id).eq("kind","video"));
  if(k===2){const{data}=await sb.from("reposts").select("post_id").eq("user_id",id),ids=(data||[]).map(x=>x.post_id);return ids.length?fetchPosts(q=>q.in("id",ids)):[]}
  let L=await fetchPosts(q=>q.eq("author",id).eq("kind","post"));if(c.u.replies_as_posts&&L)L=mergeRep(L,await repliesAsPosts(id));return L}
async function setOp(n){const id=curProf;if(!id||n===optab)return;const o=optab;optab=n;
  document.querySelectorAll("[data-op]").forEach(b=>b.classList.toggle("on",+b.dataset.op===n));const bar=$(".ptabs");bar&&bar.style.setProperty("--i",n);
  const box=$("#opl"),key=id+":"+n;if(!box)return;
  if(opc[key]){box.innerHTML=opc[key];slide(box,n-o);return}
  box.innerHTML='<div class="skl"></div>';slide(box,n-o);
  const l=await opList(id,n);if(curProf!==id||optab!==n)return;opc[key]=opHtml(l,n);const b2=$("#opl");if(b2)b2.innerHTML=opc[key]}
async function profView0(id){if(id===me.id)return show(2);curProf=id;optab=0;opc={};opCtx=null;const m=$("#mn");m.className="";m.innerHTML='<div class="skl"></div>';document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-current","false"));
  const[pr,st,fl,bl]=await Promise.all([sb.from("profiles").select("*").eq("id",id).maybeSingle(),sb.from("profile_stats").select("*").eq("profile_id",id).maybeSingle(),sb.from("follows").select("status").eq("follower",me.id).eq("following",id).maybeSingle(),sb.from("blocks").select("blocked").eq("blocker",me.id).eq("blocked",id).maybeSingle()]);
  if(curProf!==id)return;
  const u=pr.data;if(!u){m.innerHTML='<div class="empty"><b>Perfil no encontrado</b></div>';return}const f=fl.data&&fl.data.status,lab=f==="accepted"?"Siguiendo":f==="pending"?"Solicitud enviada":u.is_private?"Solicitar seguir":"Seguir";
  const ok=!bl.data&&(!u.is_private||f==="accepted");opCtx={u,ok};
  const L=ok?await opList(id,0):[];if(curProf!==id)return;opc[id+":0"]=opHtml(L,0);
  const body=bl.data?`<div class="empty"><b>Bloqueaste a esta persona</b>Desbloquéala para volver a ver sus publicaciones.</div>`:!ok?`<div class="empty"><b>Cuenta privada</b>Sigue a esta persona para ver sus publicaciones.</div>`:`${opTabs(0)}<div id="opl">${opc[id+":0"]}</div>`;
  m.innerHTML=`<div class="pbar"><button class="ib" data-bk="1" aria-label="Volver">${ic("back")}</button><b>@${esc(u.username)}</b><button class="ib" data-pu="${id}" aria-label="Más opciones">${ic("dots")}</button></div>${head(u,st.data||{})}<div class="pfb"><h2>${esc(u.display_name)}</h2><span class="u">@${esc(u.username)}${u.is_private?" · cuenta privada":""}</span><p>${fmt(u.bio)}</p><div class="pact">${bl.data?`<button class="btn" data-ub="${id}">Desbloquear</button>`:`<button class="btn${f?" ghost":""}" data-f="${id}" data-pv="${u.is_private?1:0}" data-st="${f||""}">${lab}</button><button class="btn ghost" data-ch="${id}">Mensaje</button>`}</div></div>${body}`;m.scrollTop=0}
async function reqSheet(ti){const{data}=await sb.from("follows").select("follower").eq("following",me.id).eq("status","pending");const pm=await profMap((data||[]).map(r=>r.follower));(data||[]).forEach(r=>r.profiles=pm[r.follower]||{});
  sheet(`${hd(ti||"Solicitudes")}${(data||[]).map(r=>`<div class="srow"><span><b>${esc(r.profiles.display_name)}</b> <span class="u">@${esc(r.profiles.username)}</span></span><span><button class="btn" data-ra="${r.follower}" data-ok="1">Aceptar</button> <button class="btn ghost" data-ra="${r.follower}">Rechazar</button></span></div>`).join("")||`<p class="u">${ti?"Sin novedades por ahora. Los me gusta, comentarios y tickets llegan pronto.":"No hay solicitudes."}</p>`}`)}
const NG=[["like","Me gusta"],["comment","Comentarios"],["mention","Menciones"],["follow","Seguidores"],["ticket","Tickets"]],NT={like:"le dio me gusta a tu publicación",comment:"comentó tu publicación",follow:"empezó a seguirte",follow_request:"quiere seguirte",ticket:"te donó un ticket",mention:"te mencionó"};
async function bdot(){if(!me)return;const[n,m]=await Promise.all([sb.from("notifications").select("id",{count:"exact",head:true}).is("read_at",null),sb.from("messages").select("id",{count:"exact",head:true}).eq("recipient",me.id).is("read_at",null).is("deleted_at",null)]),a=$("#bn .dot"),b=$("#bm .dot");if(a)a.hidden=!n.count;if(b)b.hidden=!m.count}
async function notSheet(){
  const[nr,rq]=await Promise.all([sb.from("notifications").select("id,actor_id,kind,post_id,tier,created_at,read_at").order("created_at",{ascending:false}).limit(80),sb.from("follows").select("follower",{count:"exact"}).eq("following",me.id).eq("status","pending").limit(2)]);
  if(nr.error)return T(ERR(nr.error));
  const seen=new Set(),L=(nr.data||[]).filter(n=>{if(n.kind==="follow_request")return false;if(n.kind==="comment"||n.kind==="ticket")return true;const k=n.kind+n.actor_id+n.post_id;if(seen.has(k))return false;seen.add(k);return true});
  const pend=rq.data||[],np=rq.count||0,tp=p=>p.thumb_path||(p.kind==="post"?p.media_path:null);
  const[pm,tm]=await Promise.all([profMap([...L.map(n=>n.actor_id),...pend.map(r=>r.follower)].filter(Boolean)),(async()=>{const ids=[...new Set(L.map(n=>n.post_id).filter(Boolean))];if(!ids.length)return{};
    const{data}=await sb.from("posts").select("id,kind,media_path,thumb_path").in("id",ids),P2=data||[],url=await signed([...new Set(P2.map(tp).filter(Boolean))]);return Object.fromEntries(P2.map(p=>[p.id,url(tp(p))]))})()]);
  const now=Date.now(),bk=n=>{const a=now-new Date(n.created_at);return a<864e5?"Hoy":a<6048e5?"Esta semana":a<2592e6?"Últimos 30 días":"Antes"},ORD=["Hoy","Esta semana","Últimos 30 días","Antes"];
  const row=n=>{const u=(n.actor_id&&pm[n.actor_id])||{display_name:"Alguien"},th=n.post_id&&tm[n.post_id],tg=n.post_id?`data-pcv="${n.post_id}"`:n.actor_id?`data-cu="${n.actor_id}"`:"";
    return `<button class="nrow${n.read_at?"":" unr"}" ${tg}>${ava(u)}<span class="nrt"><b>${esc(u.username||u.display_name)}</b> ${NT[n.kind]||""}${n.kind==="ticket"&&n.tier?" "+esc(n.tier):""}. <small>${rel(n.created_at)}</small></span>${th?`<img class="nth" src="${th}" alt="">`:""}</button>`};
  const top=np?`<button class="nrow" id="rq"><span class="stk2">${pend.slice(0,2).map(r=>ava(pm[r.follower]||{display_name:"?"})).join("")}</span><span class="nrt"><b>Solicitudes de seguidores</b><br><small>${esc((pm[pend[0].follower]||{}).username||"")}${np>1?" + "+(np-1)+" más":""}</small></span><i class="udot"></i><span class="chev">${ic("back")}</span></button>`:"";
  const body=ORD.map(g=>{const a=L.filter(n=>bk(n)===g);return a.length?`<h3 class="ng">${g}</h3>${a.map(row).join("")}`:""}).join("");
  sheet(`<div class="ibx-h"><button class="ib" data-x="1" aria-label="Volver">${ic("back")}</button><b>Notificaciones</b><span style="width:44px"></span></div>${top}${body||(np?"":'<p class="u" style="text-align:center;padding:30px 0">Sin novedades por ahora.</p>')}`,1);
  sb.rpc("mark_notifications_read").then(()=>bdot())}
const kfmt=n=>n>=1e6?(n/1e6).toFixed(1).replace(".0","")+" M":n>=1e3?(n/1e3).toFixed(1).replace(".0","")+" mil":String(n);
const vrLbl=(open,n)=>open?"<span>Ocultar respuestas</span>":`<span>Ver ${n} ${n===1?"respuesta":"respuestas"} más</span>`;
async function commentSheet(pid,focusId){
  if(cmPid!==pid){cmOpen=new Set();cmPid=pid}cmReply=null;
  const[r1,r2]=await Promise.all([sb.from("comments").select("id,author,body,created_at,parent_id").eq("post_id",pid).order("created_at"),sb.rpc("comment_likes_for_post",{p_post:pid})]);
  const data=(r1.data||[]).filter(c=>!muted.has(c.author)),lk={},likesOn=!r2.error;if(likesOn)(r2.data||[]).forEach(x=>lk[x.comment_id]={n:Number(x.likes)||0,on:!!x.liked});
  const pm=await profMap(data.map(c=>c.author));data.forEach(c=>{c.profiles=pm[c.author]||{};cmeta[c.id]=c.author});
  const po=(pmap[pid]||{}).author===me.id,roots=data.filter(c=>!c.parent_id),reps={};data.filter(c=>c.parent_id).forEach(c=>(reps[c.parent_id]=reps[c.parent_id]||[]).push(c));
  const one=(c,root,isRep)=>{const u=c.profiles||{},l=lk[c.id]||{n:0,on:false};
    return `<div class="cmt${isRep?" rp":""}" id="c-${c.id}"><button class="wb" data-u="${c.author}" aria-label="Ver perfil">${ava(u)}</button><div class="cmb"><div class="cmh"><b>${esc(u.username||u.display_name||"")}</b><small>${rel(c.created_at)}</small></div><p translate="no">${esc(c.body).replace(/(^|\s)@([\w.]+)/g,'$1<span class="mn">@$2</span>')}</p><div class="cma"><button class="lnk" data-rep="${root}" data-rn="${esc(u.username||"")}">Responder</button><button class="cmx" data-cmm="${c.id}" data-p="${pid}" data-own="${c.author===me.id||po?1:0}" aria-label="Opciones">···</button></div></div>${likesOn?`<button class="cl${l.on?" on":""}" data-cl="${c.id}" data-n="${l.n}" aria-label="Me gusta">${ic("l")}<small>${kfmt(l.n)}</small></button>`:""}</div>`};
  const list=roots.map(c=>{const r=reps[c.id]||[],open=cmOpen.has(c.id);
    return `<div class="thr">${one(c,c.id,false)}${r.length?`<div class="rps" id="rp-${c.id}"${open?"":" hidden"}>${r.map(x=>one(x,c.id,true)).join("")}</div><button class="lnk vr" data-vr="${c.id}">${vrLbl(open,r.length)}</button>`:""}</div>`}).join("")||'<p class="u" style="text-align:center;padding:28px 0">Sé el primero en comentar.</p>';
  sheet(`<div class="grab"></div><div class="cmt-h"><b>Comentarios</b></div><div class="cml">${list}</div><div class="cmf"><div class="rpb" id="rpb" hidden><span>Respondiendo a <b id="rpu"></b></span><button class="lnk" data-rpx="1" aria-label="Cancelar respuesta">✕</button></div><div class="cmi">${ava(me)}<input id="ci" maxlength="300" placeholder="Agrega un comentario…" autocomplete="off"><button class="sendb" id="cs2" data-p="${pid}" aria-label="Enviar comentario"><svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20"/></svg>${ic("send")}</button></div><small class="cas">Mantén 3 segundos el botón de enviar para comentar como publicación</small><p class="er" id="er"></p></div>`,2);
  const cl=document.querySelector(".cml");if(cl&&focusId){const el=document.getElementById("c-"+focusId);if(el)el.scrollIntoView({block:"center"});else cl.scrollTop=cl.scrollHeight}}
/* ---------- Cuenta y seguridad (v25) ---------- */
async function acctSheet(){
  let em="";try{const{data}=await sb.auth.getUser();em=(data&&data.user&&data.user.email)||""}catch(e){}
  sheet(`${hd("Cuenta y seguridad")}<small class="u">Correo de tu cuenta</small><b translate="no" style="word-break:break-all">${esc(em)||"—"}</b>
  <small class="u">Cambiar contraseña</small><input id="ap1" type="password" placeholder="Nueva contraseña (mínimo 8)" autocomplete="new-password"><input id="ap2" type="password" placeholder="Repite la nueva contraseña" autocomplete="new-password"><button class="btn" id="apw">Guardar contraseña</button>
  <small class="u">Cambiar correo</small><input id="ae" type="email" placeholder="Nuevo correo" autocomplete="email" inputmode="email"><button class="btn ghost" id="aem">Enviar confirmación</button>
  <small class="u">Si perdiste un teléfono o sospechas de alguien, cierra tu sesión en todos los demás dispositivos.</small><button class="btn ghost" id="aot">Cerrar sesión en otros dispositivos</button><p class="er" id="er"></p>`,1)}
async function acctPass(){const p1=$("#ap1").value,p2=$("#ap2").value;
  if(p1.length<8)return er("Mínimo 8 caracteres.");if(p1!==p2)return er("Las contraseñas no coinciden.");
  const b=$("#apw");b.disabled=true;const{error}=await sb.auth.updateUser({password:p1});b.disabled=false;
  if(error)return er(/reauth|recent|same/i.test(error.message||"")?"Por seguridad, cierra sesión, vuelve a entrar e inténtalo otra vez. Y la contraseña nueva debe ser distinta a la actual.":ERR(error));
  $("#ap1").value=$("#ap2").value="";er("Contraseña cambiada.",1)}
async function acctMail(){const email=$("#ae").value.trim().toLowerCase();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return er("Escribe un correo válido.");
  const b=$("#aem");b.disabled=true;const{error}=await sb.auth.updateUser({email},{emailRedirectTo:redir()});b.disabled=false;
  if(error)return er(ERR(error));er("Te enviamos un correo para confirmar el cambio. Revisa también el correo anterior.",1)}
async function acctOthers(){const b=$("#aot");b.disabled=true;const{error}=await sb.auth.signOut({scope:"others"});b.disabled=false;
  if(error)return er(ERR(error));er("Cerraste la sesión en los demás dispositivos.",1)}

/* ===================== v29 ===================== */
const FAR={"4:5":"4/5","1:1":"1/1","16:9":"16/9","9:16":"9/16"};
const frS=f=>{const z=Math.max(1,Math.min(4,+f.z||1)),k=(z-1)/2*100,c=v=>Math.max(-1,Math.min(1,+v||0));return{o:f.fit==="contain"?"contain":"cover",t:`translate(${(c(f.x)*k).toFixed(2)}%,${(c(f.y)*k).toFixed(2)}%) scale(${z})`}};
const frT=f=>{const s=frS(f);return `object-fit:${s.o};transform:${s.t}`};
const isVid=p=>p.kind==="video"||/\.(mp4|webm|mov|m4v|3gp)$/i.test(p.media_path||"");
let FRAME_OK=null;
async function frameCheck(){if(FRAME_OK!==null)return FRAME_OK;try{const{error}=await sb.from("posts").select("frame").limit(1);FRAME_OK=!error}catch(e){FRAME_OK=false}return FRAME_OK}
/* ---- foto en pantalla completa con zoom ---- */
function lbClose(){const d=document.getElementById("lb");if(d)d.remove()}
document.addEventListener("scroll",e=>{const c=e.target;if(c.classList&&c.classList.contains("car"))c.nextElementSibling.textContent=Math.round(c.scrollLeft/c.clientWidth)+1+"/"+c.children.length},true);
document.addEventListener("play",e=>{const v=e.target;if(v.tagName==="VIDEO"&&v.controls)document.querySelectorAll("video").forEach(o=>{if(o!==v)o.pause()})},true);
function vidBig(pid){const p=pmap[pid];if(!p||!p.url)return;lbClose();document.querySelectorAll("video").forEach(v=>v.pause());const d=document.createElement("div");d.className="lb";d.id="lb";
  d.innerHTML=`<button class="lbx" aria-label="Cerrar">${ic("back")}</button><video src="${p.url}" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain"></video>`;d.querySelector(".lbx").onclick=()=>lbClose();document.body.appendChild(d)}
function lightbox(pid,n){const p=pmap[pid];if(!p||!p.url||isVid(p))return;lbClose();const d=document.createElement("div");d.className="lb";d.id="lb";
  d.innerHTML=`<button class="lbx" aria-label="Cerrar">${ic("back")}</button><img src="${p.url}" alt="" draggable="false">`;document.body.appendChild(d);
  const im=d.querySelector("img");let s=1,tx=0,ty=0,d0=0,s0=1,last=0;const pts=new Map();
  if(p.urls){let k=n||0,x0=null,two=false;const c=document.createElement("span");c.style.cssText="position:absolute;bottom:24px;left:0;right:0;text-align:center;color:#fff";d.appendChild(c);
    const go=i=>{k=Math.max(0,Math.min(p.urls.length-1,i));im.src=p.urls[k];s=1;tx=ty=0;im.style.transform="";c.textContent=(k+1)+" / "+p.urls.length};go(k);
    d.addEventListener("pointerdown",e=>{if(x0===null){x0=e.clientX;two=false}else two=true});
    d.addEventListener("pointerup",e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(!two&&s===1&&Math.abs(dx)>60)go(k+(dx<0?1:-1))});
    d.addEventListener("pointercancel",()=>{x0=null})}
  const ap=()=>{im.style.transform=`translate(${tx}px,${ty}px) scale(${s})`};
  const cl=()=>{const mx=Math.max(0,(im.clientWidth*s-d.clientWidth)/2),my=Math.max(0,(im.clientHeight*s-d.clientHeight)/2);tx=Math.max(-mx,Math.min(mx,tx));ty=Math.max(-my,Math.min(my,ty))};
  d.addEventListener("pointerdown",e=>{if(e.target.closest(".lbx"))return;try{d.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const[a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])||1;s0=s}
    const n=Date.now();if(pts.size===1&&n-last<300){s=s>1?1:2.5;if(s===1)tx=ty=0;cl();ap()}last=n});
  d.addEventListener("pointermove",e=>{const o=pts.get(e.pointerId);if(!o)return;
    if(pts.size===2){pts.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...pts.values()];s=Math.max(1,Math.min(5,s0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0));cl();ap()}
    else{if(s>1){tx+=e.clientX-o[0];ty+=e.clientY-o[1];cl();ap()}pts.set(e.pointerId,[e.clientX,e.clientY])}});
  ["pointerup","pointercancel"].forEach(ev=>d.addEventListener(ev,e=>{pts.delete(e.pointerId);if(s<1.02){s=1;tx=ty=0;ap()}}));
  d.querySelector(".lbx").addEventListener("click",lbClose)}
/* ---- videos que te mandan: se abren dentro de Videos, como en la sección ---- */
let reelFirst=null;
function openReel(p){closeSheet();reelFirst=p.id;delete keep[1];return tab===1?show0(1):show(1)}
/* ---- buscador a pantalla completa ---- */
let SR=null;
const srRecent=()=>{try{return JSON.parse(localStorage.getItem("tika_srch")||"[]")}catch(e){return[]}};
function srSave(t){try{localStorage.setItem("tika_srch",JSON.stringify([t,...srRecent().filter(x=>x!==t)].slice(0,8)))}catch(e){}}
function srchOpen(q0,go){
  sheet(`<div class="srh"><button class="ib" data-x="1" aria-label="Volver">${ic("back")}</button><div class="srb">${ic("srch")}<input id="sqi" type="search" enterkeyhint="search" placeholder="Buscar" autocomplete="off"><button class="srx" id="sqx" aria-label="Borrar" hidden>✕</button></div></div><div id="srl"></div>`,1);
  const i=$("#sqi");i.value=q0||"";let h;SR=null;
  const upd=()=>{$("#sqx").hidden=!i.value};
  i.addEventListener("input",()=>{upd();clearTimeout(h);h=setTimeout(srSuggest,250)});
  i.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();i.blur();srRun(i.value.trim())}});
  upd();if(go&&q0)srRun(q0);else{srSuggest();setTimeout(()=>{const x=$("#sqi");if(x)x.focus()},60)}}
async function srSuggest(){const i=$("#sqi"),c=$("#srl");if(!i||!c)return;const t=i.value.trim().replace(/[%,()*]/g,"").replace(/^[@#]/,"");SR=null;
  if(!t){const r=srRecent();c.innerHTML=r.length?`<h3 class="ng">Recientes</h3>${r.map(x=>`<div style="display:flex;align-items:center"><button class="crow" style="flex:1;min-width:0" data-sr="${esc(x)}"><span class="srq">${ic("srch")}</span><span class="cb"><b>${esc(x)}</b></span></button><button data-srdel="${esc(x)}" aria-label="Eliminar búsqueda" style="flex:none;width:40px;height:40px;border:0;background:none;color:var(--mute);font-size:16px;cursor:pointer">✕</button></div>`).join("")}`:'<div class="empty">Busca personas, #hashtags y publicaciones.</div>';return}
  const{data}=await sb.from("profiles").select("id,username,display_name,avatar_path").or(`username.ilike.%${t}%,display_name.ilike.%${t}%`).limit(8);
  if(!$("#sqi")||$("#sqi").value.trim().replace(/[%,()*]/g,"").replace(/^[@#]/,"")!==t)return;
  c.innerHTML=`<button class="crow" data-sr="${esc(i.value.trim())}"><span class="srq">${ic("srch")}</span><span class="cb"><b>Buscar «${esc(i.value.trim())}»</b></span></button>${(data||[]).filter(u=>u.id!==me.id).map(u=>`<button class="crow" data-cu="${u.id}">${ava(u)}<span class="cb"><b>${esc(u.display_name)}</b><span class="pv">@${esc(u.username)}</span></span></button>`).join("")}`}
async function srRun(t){if(!t)return;srSave(t);const c=$("#srl");if(!c)return;c.innerHTML='<div class="skl"></div>';
  const k=t.replace(/[%,()*\\]/g,""),isH=k[0]==="#",n=k.replace(/^[@#]/,""),tag=n.replace(/[^\p{L}\p{N}_]/gu,"");if(!n)return;
  const qp=isH?Promise.resolve({data:[]}):sb.from("profiles").select("id,username,display_name,avatar_path").or(`username.ilike.%${n}%,display_name.ilike.%${n}%`).limit(20);
  const qs=async()=>{if(isH&&tag){const l=await fetchPosts(q=>q.filter("body","imatch",`(^|[^[:alnum:]_])#${tag}($|[^[:alnum:]_])`));if(l!==null)return nm(l)}return nm(await fetchPosts(q=>q.ilike("body",`%${k}%`)))};
  const[pp,l]=await Promise.all([qp,qs()]);if(!$("#srl"))return;
  const all=l||[],people=(pp.data||[]).filter(u=>u.id!==me.id);SR={t,people,posts:all.filter(p=>!isVid(p)),nv:all.filter(p=>p.kind!=="video"&&isVid(p)),vids:all.filter(p=>p.kind==="video"),err:l===null};
  srShow(people.length?0:1)}
function srShow(i){const c=$("#srl");if(!c||!SR)return;SR.i=i;let b;
  if(i===0)b=SR.people.map(u=>`<button class="crow" data-cu="${u.id}">${ava(u)}<span class="cb"><b>${esc(u.display_name)}</b><span class="pv">@${esc(u.username)}</span></span></button>`).join("")||'<div class="empty"><b>Sin personas</b></div>';
  else if(i===1)b=SR.err?errV():SR.posts.length?SR.posts.map(card).join(""):'<div class="empty"><b>Sin publicaciones</b></div>';
  else if(i===2)b=SR.nv.length?SR.nv.map(card).join(""):'<div class="empty"><b>Sin videos</b></div>';
  else b=SR.vids.length?vgrid(SR.vids):'<div class="empty"><b>Sin videos</b></div>';
  c.innerHTML=`<div class="seg srt">${["Usuarios","Publicaciones","Videos","Verticales"].map((x,j)=>`<button data-srt="${j}" class="${j===i?"on":""}">${x}</button>`).join("")}</div>${b}`}
/* ---- crear (pantalla completa) ---- */
let CR=null,UPL=0;
const vcheck2=async f=>{if(f.size>52428800)throw new Error(`Tu video pesa ${Math.round(f.size/1048576)} MB y el máximo es 50 MB. Grábalo más corto o en calidad 720p.`);const m=await vmeta(f);if(m.d>180)throw new Error("El video dura más de 3 minutos.");return m};
function createPage(o){o=o||{};CR={mode:"p",step:1,text:"",file:null,kind:null,meta:null,fr:null,url:null,nat:null};try{CR.text=localStorage.getItem("tika_draft")||""}catch(e){}
  sheet(`<div class="crb"><button class="ib" data-x="1" aria-label="Cerrar">✕</button><b id="crt">Nueva publicación</b><button class="crn" id="crnext">Publicar</button></div><div class="crv" id="crv"></div><div class="crtabs" id="crtabs"><button data-crm="p" class="on">PUBLICACIÓN</button><button data-crm="v">VIDEO CORTO</button></div><input id="crf" type="file" hidden>`,1);
  $("#sh .panel").classList.add("crp");
  onBack=()=>{if(CR&&CR.step===2){CR.step=1;crRender()}else closeSheet()};
  document.querySelectorAll("[data-crm]").forEach(b=>b.addEventListener("click",()=>crMode(b.dataset.crm)));
  $("#crnext").addEventListener("click",crNext);
  $("#crf").addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";crPick(f)});
  const pn=$("#sh .panel");let sx=0,sy=0,ok=false;
  pn.addEventListener("touchstart",e=>{ok=!e.target.closest("#fe,input,textarea,select");sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  pn.addEventListener("touchend",e=>{if(!ok||!CR||CR.step!==1)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)crMode(CR.mode==="p"?"v":"p")},{passive:true});
  crRender();if(o.file)crPick(o.file,true)}
function crMode(m){if(!CR||CR.mode===m||CR.step!==1)return;CR.mode=m;
  if(CR.file){if(m==="v"){if(CR.kind!=="video"){crClear()}else CR.fr={ar:"9:16",fit:CR.meta.h>CR.meta.w?"cover":"contain",z:1,x:0,y:0}}else CR.fr={ar:"o",fit:"cover",z:1,x:0,y:0}}
  crRender()}
function crClear(){if(CR.url)URL.revokeObjectURL(CR.url);CR.file=null;CR.url=null;CR.fr=null;CR.meta=null;CR.nat=null;CR.kind=null}
async function crPick(f,auto){if(!f||!CR)return;
  try{const isV=/^video\//.test(f.type||"")||/\.(mp4|mov|webm|m4v|3gp)$/i.test(f.name||"");let meta=null;
    if(isV){T("Revisando el video…");meta=await vcheck2(f)}
    else if(/hei[cf]/i.test(f.type||"")||/\.hei[cf]$/i.test(f.name||""))throw new Error("Ese formato de foto (HEIC) no se puede leer. Elige una foto JPG, PNG o WebP.");
    if(!CR)return;if(auto&&isV&&meta.h>meta.w)CR.mode="v";
    if(CR.mode==="v"&&!isV)throw new Error("Elige un video.");
    crClear();CR.file=f;CR.kind=isV?"video":"image";CR.meta=meta;CR.url=URL.createObjectURL(f);CR.nat=isV?`${meta.w}/${meta.h}`:null;
    CR.fr=CR.mode==="v"?{ar:"9:16",fit:meta.h>meta.w?"cover":"contain",z:1,x:0,y:0}:{ar:"o",fit:"cover",z:1,x:0,y:0};crRender()}
  catch(e){T(e.message||ERR(e))}}
function crMedia(){if(!CR.file)return `<button class="crpk" id="crpk">${ic("img")}<span>${CR.mode==="v"?"Elegir video de la galería":"Adjuntar foto o video"}</span></button><small class="u crh">${CR.mode==="v"?"Hasta 3 minutos y 50 MB. Si es horizontal, podrás ajustarlo para que se vea bien.":"Foto o video (hasta 3 minutos y 50 MB)."}</small>`;
  const f=CR.fr,img=CR.kind==="image",orig=f.ar==="o",adj=!orig&&(CR.mode==="v"||img),
    media=img?`<img class="fm" src="${CR.url}" alt="" draggable="false">`:`<video class="fm" src="${CR.url}#t=0.1" muted loop playsinline autoplay></video>`,
    chips=CR.mode==="v"?"":["o","4:5","1:1","16:9"].map(a=>`<button class="chip${f.ar===a?" on":""}" data-fea="${a}">${a==="o"?"Original":a}</button>`).join("");
  return `<div class="fe" id="fe">${media}</div><div class="fec">${chips?`<div class="chips">${chips}</div>`:""}${orig?"":`<div class="chips"><button class="chip${f.fit==="cover"?" on":""}" data-fef="cover">Llenar</button><button class="chip${f.fit==="contain"?" on":""}" data-fef="contain">Ajustar</button></div>`}${adj?`<label class="fez">Zoom <input id="fez" type="range" min="1" max="4" step="0.05" value="${f.z}"></label><small class="u">Arrastra para mover. La gente puede tocar la foto y verla completa.</small>`:""}<button class="btn ghost" id="crrm">Quitar</button></div>`}
function crRender(){const v=$("#crv");if(!v||!CR)return;const p=CR.mode==="p",s1=CR.step===1;
  $("#crt").textContent=p?"Nueva publicación":s1?(CR.file?"Ajustar video":"Nuevo video corto"):"Descripción";
  $("#crnext").textContent=(p||!s1)?"Publicar":"Siguiente";
  document.querySelectorAll("[data-crm]").forEach(b=>b.classList.toggle("on",b.dataset.crm===CR.mode));$("#crtabs").hidden=!s1;
  v.innerHTML=p?`<textarea id="crx" class="crxt" maxlength="500" placeholder="Escribe un mensaje…">${esc(CR.text)}</textarea>${crMedia()}`:s1?crMedia():`<div class="crsm">${CR.url?`<video src="${CR.url}#t=0.1" muted playsinline preload="metadata"></video>`:""}<textarea id="crx" class="crxt" maxlength="500" placeholder="Escribe una descripción…">${esc(CR.text)}</textarea></div>`;
  if(p&&CR.file&&CR.kind==="image"){CR.more=CR.more||[];const box=document.createElement("div");box.style.cssText="display:flex;flex-wrap:wrap;gap:8px;padding:8px 16px";
    CR.more.forEach((f,i)=>{const b=document.createElement("button"),u=URL.createObjectURL(f),g=new Image();g.onload=()=>URL.revokeObjectURL(u);g.src=u;g.style.cssText="width:64px;height:64px;object-fit:cover;border-radius:8px";b.setAttribute("aria-label","Quitar foto");b.append(g,"✕");b.onclick=()=>{CR.more.splice(i,1);crRender()};box.appendChild(b)});
    const add=document.createElement("button"),inp=document.createElement("input");add.className="btn ghost";add.textContent="Agregar más fotos";inp.type="file";inp.accept="image/jpeg,image/png,image/webp";inp.multiple=true;
    add.onclick=()=>inp.click();inp.onchange=()=>{CR.more=CR.more.concat([...inp.files]).slice(0,9);crRender()};box.appendChild(add);v.appendChild(box)}
  const x=$("#crx");if(x)x.addEventListener("input",()=>{CR.text=x.value;try{localStorage.setItem("tika_draft",x.value)}catch(_){}});
  const pk=$("#crpk");if(pk)pk.addEventListener("click",()=>{const i=$("#crf");i.accept=CR.mode==="v"?"video/*":"image/*,video/*";i.click()});
  const rm=$("#crrm");if(rm)rm.addEventListener("click",()=>{crClear();CR.more=[];crRender()});
  document.querySelectorAll("[data-fea]").forEach(b=>b.addEventListener("click",()=>{CR.fr.ar=b.dataset.fea;if(CR.fr.ar==="o"){CR.fr.z=1;CR.fr.x=CR.fr.y=0}crRender()}));
  document.querySelectorAll("[data-fef]").forEach(b=>b.addEventListener("click",()=>{CR.fr.fit=b.dataset.fef;crRender()}));
  const z=$("#fez");if(z)z.addEventListener("input",()=>{CR.fr.z=+z.value;feApply()});
  const fe=$("#fe");if(fe){const m=fe.querySelector(".fm");if(m.tagName==="IMG")m.addEventListener("load",()=>{CR.nat=m.naturalWidth+"/"+m.naturalHeight;feApply()});feApply();feGestures(fe)}}
function feApply(){const fe=$("#fe");if(!fe||!CR||!CR.fr)return;const f=CR.fr,host=$("#crv"),r=(f.ar==="o"?(CR.nat||"1/1"):FAR[f.ar]).split("/"),rr=(+r[0])/(+r[1])||1;
  const W0=Math.min((host.clientWidth||340)-32,520),H0=Math.max(220,innerHeight*.52),w=Math.min(W0,H0*rr);fe.style.width=w+"px";fe.style.height=(w/rr)+"px";
  const m=fe.querySelector(".fm"),s=frS(f),zoomOk=f.ar!=="o"&&(CR.mode==="v"||CR.kind==="image");m.style.objectFit=f.ar==="o"?"contain":s.o;m.style.transform=zoomOk?s.t:"none"}
function feGestures(fe){const pts=new Map();let d0=1,z0=1;
  fe.addEventListener("pointerdown",e=>{try{fe.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])||1;z0=CR.fr.z}});
  fe.addEventListener("pointermove",e=>{const o=pts.get(e.pointerId),f=CR&&CR.fr;if(!o||!f||f.ar==="o"||(CR.mode==="p"&&CR.kind==="video"))return;
    if(pts.size===2){pts.set(e.pointerId,[e.clientX,e.clientY]);const[a,b]=[...pts.values()];f.z=Math.max(1,Math.min(4,z0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0));const zs=$("#fez");if(zs)zs.value=f.z}
    else{const w=fe.clientWidth,h=fe.clientHeight,kx=(f.z-1)/2*w,ky=(f.z-1)/2*h;if(kx>0)f.x=Math.max(-1,Math.min(1,f.x+(e.clientX-o[0])/kx));if(ky>0)f.y=Math.max(-1,Math.min(1,f.y+(e.clientY-o[1])/ky));pts.set(e.pointerId,[e.clientX,e.clientY])}
    feApply()});
  ["pointerup","pointercancel"].forEach(ev=>fe.addEventListener(ev,e=>pts.delete(e.pointerId)))}
function crNext(){if(!CR)return;if(CR.mode==="v"&&CR.step===1){if(!CR.file)return T("Elige un video primero");CR.step=2;return crRender()}return crPublish()}
function frameOut(){if(!FRAME_OK||!CR.fr||!CR.file)return null;const f=CR.fr;if(f.ar==="o")return null;if(CR.mode==="p"&&CR.kind==="video")return{ar:f.ar,fit:f.fit,z:1,x:0,y:0};
  if(CR.mode==="v"&&f.fit==="cover"&&f.z===1&&!f.x&&!f.y)return null;return{ar:f.ar,fit:f.fit,z:+(+f.z).toFixed(2),x:+(+f.x).toFixed(3),y:+(+f.y).toFixed(3)}}
function crPublish(){const t=CR.text.trim();if(CR.mode==="p"&&!t&&!CR.file)return T("Escribe algo o adjunta una foto o video");if(CR.mode==="v"&&!CR.file)return T("Elige un video");
  const job={mode:CR.mode,text:t,file:CR.file,kind:CR.kind,meta:CR.meta,fr:frameOut(),more:CR.mode==="p"&&CR.kind==="image"?CR.more||[]:[]};try{localStorage.removeItem("tika_draft")}catch(e){}closeSheet();CR=null;bgPublish(job)}
const RUN=new Set();
function pdb(mode,fn){return new Promise((res,rej)=>{const o=indexedDB.open("tika_pend",1);o.onupgradeneeded=()=>o.result.createObjectStore("j",{keyPath:"id"});o.onerror=()=>rej(o.error);
  o.onsuccess=()=>{const db=o.result,tx=db.transaction("j",mode),q=fn(tx.objectStore("j"));tx.oncomplete=()=>{db.close();res(q&&q.result)};tx.onerror=tx.onabort=()=>{db.close();rej(tx.error)}}})}
const pput=j=>pdb("readwrite",s=>s.put(j)).then(()=>true,()=>false),pdel=id=>pdb("readwrite",s=>s.delete(id)).catch(()=>{});
async function pendCheck(){const old=document.getElementById("pend");if(old)old.remove();if(!me)return;let l=[];try{l=await pdb("readonly",s=>s.getAll())}catch(e){return}
  const j=l.find(x=>x.owner===me.id&&!RUN.has(x.id));if(!j||document.getElementById("pend"))return;
  const d=document.createElement("div");d.id="pend";d.style.cssText="position:fixed;left:12px;right:12px;bottom:84px;z-index:60;background:#222;color:#fff;border-radius:14px;padding:12px;display:flex;gap:8px;align-items:center";
  d.innerHTML='<span style="flex:1">Tienes una publicación pendiente</span><button class="btn">Reintentar</button><button class="btn ghost" style="color:#fff">Descartar</button>';
  const[a,b]=d.querySelectorAll("button");a.onclick=()=>{d.remove();bgPublish(j)};
  b.onclick=()=>{if(b.dataset.ok){pdel(j.id).then(pendCheck)}else{b.dataset.ok=1;b.textContent="¿Seguro?"}};document.body.appendChild(d)}
async function bgPublish(j){if(!j.id){j.id=crypto.randomUUID();j.owner=me.id;j.at=Date.now()}if(j.owner!==me.id||RUN.has(j.id))return;RUN.add(j.id);UPL++;let pill=document.getElementById("upl");if(!pill){pill=document.createElement("div");pill.id="upl";pill.className="upl";document.body.appendChild(pill)}
  const set=m=>{const e=document.getElementById("upl");if(e)e.textContent=m},ups=[];set("Subiendo… 0%");let ok=false;
  if(!await pput(j))T("No se pudo guardar el borrador: no cierres la app");
  try{if(j.sent){let q=sb.from("posts").select("id").eq("author",me.id);q=j.path?q.eq("media_path",j.path):q.eq("body",j.text).gte("created_at",new Date(j.at-60000).toISOString());const p=await q.limit(1);if(p.error)throw p.error;if(p.data.length){ok=true;ups.length=0;cache={};T("Ya estaba publicada");return}}
    const base=`${me.id}/${crypto.randomUUID()}`,row={author:me.id,kind:j.mode==="v"?"video":"post",body:j.text};
    if(j.kind==="video"){const m=j.meta,ext=vext(j.file),ct=vtype(j.file,ext),th=m.thumb||await blankThumb(m);ups.push(`${base}.${ext}`,`${base}_t.jpg`);
      await Promise.all([upx(`${base}.${ext}`,j.file,ct,p=>set("Subiendo… "+Math.min(99,Math.round(p*100))+"%")),up(`${base}_t.jpg`,th,"image/jpeg")]);
      Object.assign(row,{media_path:`${base}.${ext}`,thumb_path:`${base}_t.jpg`,duration_s:Math.max(1,Math.ceil(m.d)),width:m.w,height:m.h})}
    else if(j.file){const[big,sm]=await imgs(j.file,[[1440,.82],[480,.75]]);ups.push(`${base}.jpg`,`${base}_t.jpg`);await Promise.all([up(`${base}.jpg`,big,"image/jpeg"),up(`${base}_t.jpg`,sm,"image/jpeg")]);Object.assign(row,{media_path:`${base}.jpg`,thumb_path:`${base}_t.jpg`})}
    if(j.fr&&FRAME_OK)row.frame=j.fr;
    if(j.more&&j.more.length){row.extra=[];for(const[i,f]of j.more.entries()){set(`Subiendo foto ${i+2}…`);const[big]=await imgs(f,[[1440,.82]]),path=`${base}_${i+2}.jpg`;ups.push(path);await up(path,big,"image/jpeg");row.extra.push(path)}}
    j.sent=true;j.path=row.media_path||null;await pput(j);
    let r=await sb.from("posts").insert(row).select("id").single();
    if(r.error&&j.kind==="video"&&/constraint|check/i.test(r.error.message||"")){row.width=1080;row.height=1920;r=await sb.from("posts").insert(row).select("id").single()}
    if(r.error)throw r.error;ok=true;ups.length=0;cache={};pc={};
    T(j.mode==="v"?"¡Tu video corto ya está publicado!":"¡Tu publicación ya está publicada!");
    const m=$("#mn");if(m&&!$("#sh")&&m.scrollTop<80&&(tab===0||tab===2))show0(tab)}
  catch(e){if(ups.length)sb.storage.from("media").remove(ups).catch(()=>{});T(ERR(e)||"No se pudo publicar. Intenta de nuevo.")}
  finally{UPL--;RUN.delete(j.id);if(ok)pdel(j.id).then(pendCheck);else pendCheck();if(!UPL){const e=document.getElementById("upl");if(e)e.remove()}}}

function cmMenu(cid,pid,own){sheet(`${hd("Opciones")}${own?`<button class="btn ghost" data-dc="${cid}" data-p="${pid}">Borrar comentario</button>`:`<button class="btn ghost" data-rc="${cid}">Denunciar comentario</button>`}<button class="btn ghost" data-x="1">Cancelar</button>`)}
async function google(){
  try{
    const{data,error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:redir(),skipBrowserRedirect:NATIVE}});
    if(error)throw error;
    if(NATIVE&&data&&data.url){const B=Capacitor.Plugins&&Capacitor.Plugins.Browser;if(B)return B.open({url:data.url});location.href=data.url}
  }catch(error){er(/not enabled|Unsupported/i.test(error.message||"")?"El ingreso con Google todavía no está activado.":ERR(error))}
}

/* ---------- Hojas (paneles desde abajo) ---------- */
function sheet(h,c){closeSheet();onBack=null;const full=!!c&&c!==2,tall=c===2,d=document.createElement("div");d.className="sheet"+(full?" fs":"");d.id="sh";d.innerHTML=`<div class="panel${full?" full":""}${tall?" tall":""}">${full||tall?"":'<div class="grab"></div>'}${h}</div>`;d.addEventListener("click",e=>{if(e.target===d)closeSheet()});document.body.appendChild(d);if(d.querySelector("[data-mb]"))onBack=()=>{const b=document.querySelector("[data-mb]");b?b.click():closeSheet()}}
const closeSheet=()=>{onBack=null;if(rec)recStop(false);chat=null;const s=$("#sh");if(s)s.remove()};
const hd=t=>`<div class="ph-h"><b>${t}</b><button class="btn ghost" data-x="1">Cerrar</button></div>`;
const pkr=(id,acc,label)=>`<div class="pk"><input id="${id}" type="file" accept="${acc}" hidden><button type="button" class="pkb" data-pk="${id}">${ic("img")}<span>${label}</span></button><div class="pkp" id="${id}p" hidden></div></div>`;
function pkShow(i){const p=$("#"+i.id+"p"),b=i.parentNode.querySelector(".pkb span"),f=i.files&&i.files[0];if(!p||!b)return;
  if(!b.dataset.l)b.dataset.l=b.textContent;
  if(!f){p.hidden=true;p.innerHTML="";b.textContent=b.dataset.l;return}
  const u=URL.createObjectURL(f),v=(f.type||"").startsWith("video");
  p.hidden=false;p.innerHTML=`${v?`<video src="${u}" muted playsinline></video>`:`<img src="${u}" alt="">`}<div><b>${esc(f.name.slice(0,40))}</b><small>${(f.size/1048576).toFixed(1)} MB</small></div><button type="button" class="btn ghost" data-pkx="${i.id}">Quitar</button>`;
  b.textContent="Elegir otra"}
document.addEventListener("change",e=>{const i=e.target;if(i&&i.closest&&i.closest(".pk"))pkShow(i)});
function createSheet(){sheet(`${hd("Crear")}<div class="seg"><button data-c="p" class="${cmode==="p"?"on":""}">Publicación</button><button data-c="v" class="${cmode==="v"?"on":""}">Video</button></div><textarea id="tx" maxlength="500" placeholder="${cmode==="v"?"Descripción del video":"¿Qué quieres compartir?"}"></textarea>${pkr("fi",cmode==="v"?"video/*":"image/*",cmode==="v"?"Elegir video de la galería":"Elegir foto de la galería")}<small class="u">${cmode==="v"?"Vertical, máximo 3 minutos y 50 MB.":"Foto opcional."}</small><div class="pgb" id="pgb" hidden><i></i></div><p class="er" id="er"></p><button class="btn" id="pub">Publicar</button>`);
  vchk=null;try{const d=localStorage.getItem("tika_draft");if(d)$("#tx").value=d}catch(e){}}
document.addEventListener("input",e=>{if(e.target&&e.target.id==="tx"){try{localStorage.setItem("tika_draft",e.target.value)}catch(_){}}});

/* Fotos: se leen una sola vez, se reducen y se suben en paralelo */
async function decodeImg(f){
  if(/hei[cf]/i.test(f.type||"")||/\.hei[cf]$/i.test(f.name||""))throw new Error("Ese formato de foto (HEIC) no se puede leer. Elige una foto JPG, PNG o WebP.");
  try{const b=await createImageBitmap(f,{imageOrientation:"from-image"});return{src:b,w:b.width,h:b.height,done:()=>{try{b.close()}catch(e){}}}}catch(e){}
  return new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>res({src:i,w:i.naturalWidth,h:i.naturalHeight,done:()=>URL.revokeObjectURL(u)});i.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("No se pudo leer la foto. Prueba con otra (JPG, PNG o WebP)."))};i.src=u})}
function cvs(d,sx,sy,sw,sh,w,h){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.imageSmoothingQuality="high";x.drawImage(d.src,sx,sy,sw,sh,0,0,w,h);return c}
const blobOf=(c,q)=>new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error("No se pudo procesar la imagen.")),"image/jpeg",q));
async function imgs(f,list){const d=await decodeImg(f);try{const out=[];for(const[max,q]of list){const k=Math.min(1,max/Math.max(d.w,d.h));out.push(await blobOf(cvs(d,0,0,d.w,d.h,Math.max(1,Math.round(d.w*k)),Math.max(1,Math.round(d.h*k))),q))}return out}finally{d.done()}}
async function img(f,max,q){return(await imgs(f,[[max,q]]))[0]}
async function sq(f,S,q){const d=await decodeImg(f);try{const s=Math.min(d.w,d.h),o=Math.max(1,Math.min(S,s));return await blobOf(cvs(d,(d.w-s)/2,(d.h-s)/2,s,s,o,o),q)}finally{d.done()}}

/* Videos: se revisan al elegirlos (con tiempo límite) y se suben con barra de progreso */
function vmeta(f){return new Promise((res,rej)=>{const v=document.createElement("video"),u=URL.createObjectURL(f);let done=false,tm;
  const end=(fn,x)=>{if(done)return;done=true;clearTimeout(tm);URL.revokeObjectURL(u);v.removeAttribute("src");try{v.load()}catch(e){}fn(x)};
  const ok=()=>v.duration>0&&isFinite(v.duration)&&v.videoWidth>0,info=()=>({d:v.duration,w:v.videoWidth,h:v.videoHeight}),bad="No se pudo leer el video. Prueba con otro, en formato MP4.";
  v.preload="metadata";v.muted=true;v.playsInline=true;
  v.onerror=()=>end(rej,new Error(bad));
  v.onloadedmetadata=()=>{if(!ok())return end(rej,new Error(bad));v.currentTime=Math.min(.5,v.duration/2)};
  v.onseeked=()=>{try{const k=Math.min(1,480/v.videoWidth),c=document.createElement("canvas");c.width=Math.max(1,Math.round(v.videoWidth*k));c.height=Math.max(1,Math.round(v.videoHeight*k));c.getContext("2d").drawImage(v,0,0,c.width,c.height);const inf=info();c.toBlob(b=>end(res,{...inf,thumb:b}),"image/jpeg",.8)}catch(e){end(res,{...info(),thumb:null})}};
  tm=setTimeout(()=>ok()?end(res,{...info(),thumb:null}):end(rej,new Error("El video tardó demasiado en abrirse. Prueba con otro, en formato MP4.")),12000);
  v.src=u})}
const VT={"video/mp4":"mp4","video/quicktime":"mov","video/webm":"webm","video/3gpp":"3gp","video/x-m4v":"m4v"};
const vext=f=>VT[f.type]||((((f.name||"").split(".").pop()||"").toLowerCase().match(/^[a-z0-9]{2,4}$/))||["mp4"])[0];
const vtype=(f,e)=>f.type||(e==="mov"?"video/quicktime":e==="webm"?"video/webm":"video/mp4");
async function vcheck(f){
  if(f.size>52428800)throw new Error(`Tu video pesa ${Math.round(f.size/1048576)} MB y el máximo es 50 MB. Grábalo más corto o en calidad 720p.`);
  const m=await vmeta(f);if(m.d>180)throw new Error("El video dura más de 3 minutos.");if(m.h<=m.w)throw new Error("El video debe ser vertical: grábalo con el celular parado.");return m}
async function blankThumb(m){const w=270,h=Math.max(1,Math.round(270*(m.h||480)/(m.w||270))),c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#222";x.fillRect(0,0,w,h);return blobOf(c,.7)}
document.addEventListener("change",async e=>{const i=e.target;if(!i||i.id!=="fi")return;const f=i.files&&i.files[0];vchk=null;er("");if(!f)return;
  const still=()=>{const c=$("#fi");return c&&c.files[0]===f};
  try{if(cmode==="v"){er("Revisando el video…",1);const m=await vcheck(f);if(still()){vchk={f,m};er("")}}else if(/hei[cf]/i.test(f.type||"")||/\.hei[cf]$/i.test(f.name||""))er("Ese formato de foto (HEIC) no se puede leer. Elige una foto JPG, PNG o WebP.")}
  catch(x){if(still())er(x.message)}});

/* Subidas */
const up=async(p,b,ct)=>{const{error}=await sb.storage.from("media").upload(p,b,{contentType:ct});if(error)throw error};
function xput(url,tok,blob,ct,onp){return new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open("POST",url);x.timeout=900000;
  x.setRequestHeader("Authorization","Bearer "+tok);x.setRequestHeader("apikey",SBK);x.setRequestHeader("Content-Type",ct);
  x.upload.onprogress=e=>{if(e.lengthComputable&&onp)onp(e.loaded/e.total)};
  x.onload=()=>{if(x.status>=200&&x.status<300)return res();let m="";try{const j=JSON.parse(x.responseText);m=j.message||j.error||""}catch(e){}rej(Object.assign(new Error(m||("Error "+x.status)),{status:x.status}))};
  x.onerror=x.ontimeout=()=>rej(Object.assign(new Error("Failed to fetch"),{status:0}));x.send(blob)})}
async function upx(path,blob,ct,onp){const{data:{session}}=await sb.auth.getSession();if(!session)throw new Error("Tu sesión venció. Ingresa de nuevo.");
  const url=`${SBU}/storage/v1/object/media/${path}`;
  for(let n=0;n<3;n++){try{await xput(url,session.access_token,blob,ct,onp);return}
    catch(e){if(e.status===409&&n>0)return;if(e.status>=400&&n===0){const{error}=await sb.storage.from("media").upload(path,blob,{contentType:ct});if(error)throw error;return}
      if(n===2)throw e;await new Promise(r=>setTimeout(r,1500*(n+1)));if(onp)onp(0)}}}
function prog(p){const n=Math.min(100,Math.round(p*100));er("Subiendo… "+n+"%",1);const g=$("#pgb");if(g){g.hidden=false;g.firstElementChild.style.width=n+"%"}}
async function publish(){const t=$("#tx").value.trim(),f=$("#fi").files[0],b=$("#pub");b.disabled=true;er("Preparando…",1);const ups=[];
  try{const base=`${me.id}/${crypto.randomUUID()}`,row={author:me.id,kind:cmode==="v"?"video":"post",body:t};
    if(cmode==="v"){if(!f)throw new Error("Elige un video.");const m=vchk&&vchk.f===f?vchk.m:await vcheck(f),ext=vext(f),ct=vtype(f,ext),th=m.thumb||await blankThumb(m);
      ups.push(`${base}.${ext}`,`${base}_t.jpg`);prog(0);await Promise.all([upx(`${base}.${ext}`,f,ct,prog),up(`${base}_t.jpg`,th,"image/jpeg")]);
      Object.assign(row,{media_path:`${base}.${ext}`,thumb_path:`${base}_t.jpg`,duration_s:Math.max(1,Math.ceil(m.d)),width:m.w,height:m.h})}
    else{if(!t&&!f)throw new Error("Escribe algo o añade una foto.");
      if(f){const[big,sm]=await imgs(f,[[1440,.82],[480,.75]]);ups.push(`${base}.jpg`,`${base}_t.jpg`);er("Subiendo…",1);await Promise.all([up(`${base}.jpg`,big,"image/jpeg"),up(`${base}_t.jpg`,sm,"image/jpeg")]);Object.assign(row,{media_path:`${base}.jpg`,thumb_path:`${base}_t.jpg`})}}
    const{error}=await sb.from("posts").insert(row).select("id").single();if(error)throw error;ups.length=0;
    try{localStorage.removeItem("tika_draft")}catch(e){}vchk=null;closeSheet();cache={};pc={};if(cmode==="v"){ptab=1;show(2)}else{htab=1;show(0)}T("Publicado")}
  catch(e){if(ups.length)sb.storage.from("media").remove(ups).catch(()=>{});er(ERR(e)||"No se pudo publicar. Intenta de nuevo.");const g=$("#pgb");if(g)g.hidden=true;const bb=$("#pub");if(bb)bb.disabled=false}}

/* ---------- Editar perfil (v19): foto desde la galería y cada dato por separado ---------- */
async function avatarUpload(uid,blob){const path=`${uid}/avatar.jpg`,st=sb.storage.from("avatars");
  let{error}=await st.upload(path,blob,{contentType:"image/jpeg",upsert:true,cacheControl:"60"});
  if(error){try{await st.remove([path])}catch(e){}({error}=await st.upload(path,blob,{contentType:"image/jpeg",cacheControl:"60"}))}
  if(error)throw error;
  let r=await sb.from("profiles").update({avatar_path:path}).eq("id",uid);
  if(r.error){const p2=path+"?v="+Date.now();r=await sb.from("profiles").update({avatar_path:p2}).eq("id",uid);if(r.error)throw r.error;return p2}
  return path}
/* ---------- Ajustar foto de perfil: mover y acercar dentro del círculo ---------- */
function cropPhoto(f){return new Promise(async(res,rej)=>{
  let d;try{d=await decodeImg(f)}catch(e){return rej(e)}
  const k=Math.min(1,1600/Math.max(d.w,d.h)),W=Math.max(1,Math.round(d.w*k)),H=Math.max(1,Math.round(d.h*k)),src=cvs(d,0,0,d.w,d.h,W,H);d.done();
  const S=Math.max(200,Math.min(window.innerWidth-32,380)),dpr=Math.min(2,window.devicePixelRatio||1),zmin=S/Math.min(W,H),zmax=zmin*4;let z=zmin,cx=W/2,cy=H/2;
  const o=document.createElement("div");o.className="crop";
  o.innerHTML=`<div class="crh"><button class="btn ghost" data-crx="0">Cancelar</button><b>Ajustar foto</b><button class="btn" data-crx="1">Listo</button></div><div class="crs" style="width:${S}px;height:${S}px"><canvas width="${Math.round(S*dpr)}" height="${Math.round(S*dpr)}" style="width:${S}px;height:${S}px"></canvas><div class="crm"></div></div><input class="crz" type="range" min="0" max="100" value="0" aria-label="Zoom"><small>Arrastra para mover y usa dos dedos o la barra para acercar. Lo que queda dentro del círculo es lo que se verá.</small>`;
  document.body.appendChild(o);
  const st=o.querySelector(".crs"),cv=o.querySelector("canvas"),x=cv.getContext("2d"),sl=o.querySelector(".crz");
  const draw=()=>{z=Math.max(zmin,Math.min(zmax,z));const sw=S/z;cx=Math.max(sw/2,Math.min(W-sw/2,cx));cy=Math.max(sw/2,Math.min(H-sw/2,cy));
    x.fillStyle="#000";x.fillRect(0,0,cv.width,cv.height);x.imageSmoothingQuality="high";x.drawImage(src,cx-sw/2,cy-sw/2,sw,sw,0,0,cv.width,cv.height);sl.value=Math.round((z-zmin)/(zmax-zmin)*100)};
  draw();
  const ps=new Map();let pd=0;
  st.addEventListener("pointerdown",e=>{try{st.setPointerCapture(e.pointerId)}catch(_){}ps.set(e.pointerId,[e.clientX,e.clientY]);pd=0});
  st.addEventListener("pointermove",e=>{const p=ps.get(e.pointerId);if(!p)return;
    if(ps.size===1){cx-=(e.clientX-p[0])/z;cy-=(e.clientY-p[1])/z;ps.set(e.pointerId,[e.clientX,e.clientY])}
    else{ps.set(e.pointerId,[e.clientX,e.clientY]);const v=[...ps.values()],dd=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(pd)z*=dd/pd;pd=dd}
    draw()});
  const end=e=>{ps.delete(e.pointerId);pd=0};st.addEventListener("pointerup",end);st.addEventListener("pointercancel",end);
  sl.addEventListener("input",()=>{z=zmin+(zmax-zmin)*sl.value/100;draw()});
  ["touchstart","touchmove","touchend"].forEach(n=>o.addEventListener(n,e=>e.stopPropagation(),{passive:true}));
  o.addEventListener("click",async e=>{e.stopPropagation();const b=e.target.closest("[data-crx]");if(!b)return;
    if(b.dataset.crx==="0"){o.remove();return res(null)}
    b.disabled=true;const sw=S/z,out=Math.max(64,Math.min(512,Math.round(sw))),c=document.createElement("canvas");c.width=c.height=out;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,out,out);g.imageSmoothingQuality="high";g.drawImage(src,cx-sw/2,cy-sw/2,sw,sw,0,0,out,out);
    try{const bl=await blobOf(c,.88);o.remove();res(bl)}catch(err){o.remove();rej(err)}})})}

const epRow=(k,l,v)=>`<button class="erow" data-epf="${k}"><small>${l}</small><span>${v?esc(v):'<i class="u">Añadir</i>'}</span></button>`;
function editSheet(){sheet(`<div class="ph-h eh"><button class="ib" data-epx="1" aria-label="Volver">${ic("back")}</button><b>Editar perfil</b></div><div class="epav"><button class="avb" data-epp="1" aria-label="Cambiar foto">${ava(me,1)}<span class="cam">${ic("img")}</span></button><button class="lnk2" data-epp="1">Editar foto o avatar</button></div>${epRow("n","Nombre",me.display_name)}${epRow("u","Nombre de usuario",me.username)}${epRow("b","Presentación",me.bio)}<p class="er" id="er"></p><input id="avf" type="file" accept="image/*" hidden><input id="avc" type="file" accept="image/*" capture="user" hidden>`,1)}
function epClose(){closeSheet();if(epDirty){epDirty=false;if(tab===2&&!curProf)show(2)}}
function photoMenu(){const p=document.querySelector("#sh .panel");if(!p||p.querySelector(".mm"))return;const d=document.createElement("div");d.className="mm fx";
  d.innerHTML=`<div class="mmc"><b>Foto de perfil</b><button class="btn" data-epg="1">Elegir de la galería</button><button class="btn ghost" data-epc="1">Sacar una foto</button>${me.avatar_path?'<button class="btn ghost" data-epr="1">Quitar foto actual</button>':""}<button class="btn ghost" data-epm="1">Cancelar</button></div>`;
  d.addEventListener("click",e=>{if(e.target===d)d.remove()});p.appendChild(d)}
document.addEventListener("change",async e=>{const i=e.target;if(!i||(i.id!=="avf"&&i.id!=="avc"))return;const f=i.files&&i.files[0];i.value="";const m=document.querySelector("#sh .mm");if(m)m.remove();if(!f)return;
  try{const bl=await cropPhoto(f);if(!bl)return;er("Subiendo foto…",1);const p=await avatarUpload(me.id,bl);me.avatar_path=p;avBust=Date.now();cache={};pc={};epDirty=true;editSheet();T("Foto actualizada")}
  catch(x){const m1=ERR(x),m2=(x&&x.message)||"";er("No se pudo cambiar la foto. "+m1+(m2&&m2!==m1?" ["+m2+"]":""))}});
async function avatarRemove(){const m=document.querySelector("#sh .mm");if(m)m.remove();er("Quitando foto…",1);
  try{try{await sb.storage.from("avatars").remove([String(me.avatar_path).split("?")[0]])}catch(e){}
    const{error}=await sb.from("profiles").update({avatar_path:null}).eq("id",me.id);if(error)throw error;me.avatar_path=null;cache={};pc={};epDirty=true;editSheet();T("Foto quitada")}catch(x){er(ERR(x))}}
function fieldSheet(k){const M={n:["Nombre",me.display_name||"",30],u:["Nombre de usuario",me.username||"",20],b:["Presentación",me.bio||"",160]}[k];if(!M)return;
  sheet(`<div class="ph-h eh"><button class="ib" data-epb="1" aria-label="Volver">${ic("back")}</button><b>${M[0]}</b><button class="btn" data-eps="${k}" style="margin-left:auto">Guardar</button></div>${k==="b"?`<textarea id="fv" maxlength="160" placeholder="Cuenta algo sobre ti">${esc(M[1])}</textarea>`:`<input id="fv" maxlength="${M[2]}" value="${esc(M[1])}"${k==="u"?' autocapitalize="none" autocomplete="off"':""}>`}<small class="u" id="fh">${k==="u"?"Letras, números, punto, guion o guion bajo (3 a 20).":k==="b"?`<span id="fc">${M[1].length}</span>/160`:"Es el nombre que verán en tu perfil."}</small><p class="er" id="er"></p>`,1);
  onBack=editSheet;const i=$("#fv");i.focus();try{i.setSelectionRange(i.value.length,i.value.length)}catch(e){}
  if(k==="b")i.addEventListener("input",()=>{const c=$("#fc");if(c)c.textContent=i.value.length});
  if(k==="u"){let h;i.addEventListener("input",()=>{clearTimeout(h);h=setTimeout(async()=>{const u=i.value.trim();if(!$("#fh"))return;if(!u||u.toLowerCase()===me.username.toLowerCase()){$("#fh").textContent="Letras, números, punto, guion o guion bajo (3 a 20).";return}const{data}=await sb.rpc("username_available",{u});if($("#fh"))$("#fh").textContent=data?"Disponible":"No disponible o inválido"},350)})}}
async function saveField(k){const i=$("#fv");if(!i)return;const v=i.value.trim(),b=document.querySelector("[data-eps]");let patch;
  if(k==="n"){if(!v)return er("Escribe un nombre.");patch={display_name:v}}
  else if(k==="u"){if(!/^[A-Za-z0-9._-]{3,20}$/.test(v))return er("Usuario inválido: 3 a 20 caracteres, con letras, números, punto, guion o guion bajo.");patch={username:v}}
  else patch={bio:v};
  if(b)b.disabled=true;er("Guardando…",1);
  const{error}=await sb.from("profiles").update(patch).eq("id",me.id);if(error){if(b)b.disabled=false;return er(ERR(error))}
  const r=await sb.from("profiles").select("*").eq("id",me.id).single();me=r.data||Object.assign(me,patch);cache={};pc={};epDirty=true;editSheet();T("Guardado")}
const tg=(k,t,d)=>`<div class="srow"><span><b>${t}</b><small>${d}</small></span><button class="sw ${me[k]?"on":""}" role="switch" aria-checked="${!!me[k]}" aria-label="${t}" data-k="${k}"></button></div>`;
let setSec="";
const stRow=(a,t,v="")=>`<button class="crow" style="min-height:52px" ${a}><span class="cb"><b>${t}</b></span><span class="u">${v}</span><span class="u">›</span></button>`;
const stH=t=>`<small class="u" style="margin-top:16px">${t}</small>`;
function setSheet(sec){if(sec!=null)setSec=sec;
  const sub=(t,h)=>sheet(`<div class="ph-h"><b>${t}</b><button class="btn ghost" data-sec="">Volver</button></div>${h}`,1);
  if(setSec==="priv")return sub("Privacidad",`${tg("is_private","Cuenta privada","Quien quiera seguirte tendrá que enviar una solicitud.")}${tg("show_followers","Mostrar mis seguidores","Si lo apagas, otras personas no podrán ver quién te sigue.")}${tg("show_following","Mostrar a quién sigo","Si lo apagas, otras personas no podrán ver a quién sigues.")}${tg("replies_as_posts","Mostrar mis respuestas como publicaciones","Tus comentarios aparecen en tu perfil con la publicación original debajo.")}${tg("anon_tickets","Tickets anónimos","Quien reciba tu ticket no verá tu nombre.")}`);
  if(setSec==="msg")return sub("Mensajes",`${tg("dm_followers_only","Mensajes solo de seguidores","Solo quienes te siguen podrán escribirte.")}${tg("dm_mutual_only","Mensajes solo de seguidores mutuos","Solo podrán escribirte quienes te siguen y a quienes tú también sigues.")}`);
  if(setSec==="look")return sub("Apariencia e idioma",`<small class="u">Idioma / Language</small><div class="seg" translate="no"><button data-lang="es" class="${LG()==="es"?"on":""}">Español</button><button data-lang="en" class="${LG()==="en"?"on":""}">English</button></div><div class="seg"><button data-th="light" class="${me.theme==="light"?"on":""}">Claro</button><button data-th="dark" class="${me.theme==="dark"?"on":""}">Oscuro</button></div>`);
  sheet(`${hd("Ajustes")}${stH("Quién puede ver tu contenido")}${stRow('data-sec="priv"',"Privacidad",me.is_private?"Privada":"Pública")}${stRow('data-sec="msg"',"Mensajes")}${stRow('data-set="blocked"',"Usuarios bloqueados")}${stRow('data-set="muted"',"Usuarios silenciados")}${stH("Tu app")}${stRow('data-sec="look"',"Apariencia e idioma")}${stRow('data-set="resetrec"',"Reiniciar mis recomendaciones")}${canInstall()?stRow('data-set="install"',"Instalar la app"):""}${isMod?stRow('data-set="mod"',"Panel de moderación"):""}${stH("Información y políticas")}${stRow('data-set="support"',"Ayuda y soporte")}${stRow('data-set="rules"',"Normas de la comunidad")}${stRow('data-set="terms"',"Términos y condiciones")}${stRow('data-set="privacy"',"Política de privacidad")}${stH("Cuenta")}${stRow('data-set="acct"',"Cuenta y seguridad")}${stRow('id="lo"',"Cerrar sesión")}${stRow('data-set="del"',"Eliminar mi cuenta")}<small class="u">tika · versión 33</small>`,1)}
async function upd(patch){const{error}=await sb.from("profiles").update(patch).eq("id",me.id);if(error)return T(ERR(error));Object.assign(me,patch);document.documentElement.dataset.theme=me.theme;setSheet()}
async function react(btn){const pid=btn.dataset.p,k=btn.dataset.r;if(k==="send")return shareSheet(pid);if(k==="comment")return commentSheet(pid);if(k==="ticket")return TICKETS==="soon"?soon():donateSheet(pid);
  const on=btn.classList.contains("on"),bs=[...document.querySelectorAll(`[data-p="${pid}"][data-r]`)],snap=bs.map(b=>[b,b.className,b.innerHTML]);
  const cnt=(kind,d)=>{const[i,n]=AM[kind];if(!n)return;bs.filter(b=>b.dataset.r===kind).forEach(b=>{b.innerHTML=ic(i)+Math.max(0,(parseInt(b.textContent)||0)+d)})};
  const setOn=(kind,v)=>bs.filter(b=>b.dataset.r===kind).forEach(b=>b.classList.toggle("on",v));
  const tb=k==="repost"?"reposts":k==="save"?"saves":"reactions";
  if(tb==="reactions"){const o=k==="like"?"dislike":"like";if(on){cnt(k,-1);setOn(k,false)}else{if(bs.some(b=>b.dataset.r===o&&b.classList.contains("on"))){cnt(o,-1);setOn(o,false)}cnt(k,1);setOn(k,true)}}
  else{cnt(k,on?-1:1);setOn(k,!on)}
  if(!on)bs.filter(b=>b.dataset.r===k).forEach(b=>{b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")});
  const row={post_id:pid,user_id:me.id};if(tb==="reactions")row.kind=k;
  const q=on?sb.from(tb).delete().match({post_id:pid,user_id:me.id}):tb==="reactions"?sb.from(tb).upsert(row,{onConflict:"post_id,user_id"}):sb.from(tb).insert(row);
  const{error}=await q;if(error){snap.forEach(([b,c,h])=>{b.className=c;b.innerHTML=h});return T(ERR(error))}
  if(((k==="save"&&ptab===3)||(k==="repost"&&ptab===2))&&tab===2&&on&&$("#pl"))return loadPl();if(curProf){if($("#opl"))opc[curProf+":"+optab]=$("#opl").innerHTML}else cache[tab]=$("#mn").innerHTML}


/* ---------- Atrás del celular: cierra lo abierto y vuelve a la pantalla anterior (v21) ---------- */
let vh=[],goingBack=false,armed=false;
const curView=()=>curProf?{t:"p",id:curProf}:{t:"t",n:tab};
async function show(n){if(!goingBack){const c=curView();if(!(c.t==="t"&&c.n===n)){vh.push(c);if(vh.length>25)vh.shift()}}return show0(n)}
async function profView(id){if(!goingBack&&me&&id!==me.id){vh.push(curView());if(vh.length>25)vh.shift()}return profView0(id)}
async function appBack(){
  const lbx=document.getElementById("lb");if(lbx){lbx.remove();return true}
  const cr=document.querySelector(".crop");if(cr){const b=cr.querySelector('[data-crx="0"]');if(b)b.click();return true}
  const mm=document.querySelector("#sh .mm");if(mm){mm.remove();return true}
  if($("#sh")){const f=onBack;onBack=null;if(f)f();else if(document.querySelector("[data-epx]"))epClose();else closeSheet();return true}
  if(!me||!$("#mn"))return false;
  const v=vh.pop();
  if(v){goingBack=true;try{await(v.t==="p"?profView0(v.id):show0(v.n))}finally{goingBack=false}return true}
  if(curProf||tab!==0){goingBack=true;try{await show0(0)}finally{goingBack=false}return true}
  return false}
function arm(){try{history.pushState({g:1},"")}catch(e){}}
document.addEventListener("pointerdown",()=>{if(armed)return;armed=true;try{history.replaceState({g:0},"")}catch(e){}arm()},{capture:true});
window.addEventListener("popstate",async()=>{if(!armed)return;let did=false;try{did=await appBack()}catch(e){}if(did)arm();else history.back()});


/* Mantener 3 segundos el botón de enviar = comentar como publicación */
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("#cs2");if(!b)return;lpDone=false;b.classList.add("hold");clearTimeout(lp);
  lp=setTimeout(()=>{lpDone=true;b.classList.remove("hold");try{if(navigator.vibrate)navigator.vibrate(40)}catch(_){}replyAsPost(b.dataset.p)},3000)},true);
const lpStop=()=>{clearTimeout(lp);lp=null;const b=document.querySelector("#cs2");if(b)b.classList.remove("hold")};
document.addEventListener("pointerup",lpStop,true);document.addEventListener("pointercancel",lpStop,true);
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest("#cs2"))e.preventDefault()});

/* Arrastrar hacia abajo para cerrar hojas */
document.addEventListener("pointerdown",e=>{const g=e.target.closest&&e.target.closest(".grab");if(!g)return;const p=g.closest(".panel"),sh=g.closest(".sheet");if(!p||!sh)return;
  const y0=e.clientY,t0=Date.now();let dy=0;p.style.transition="none";
  const mv=ev=>{dy=Math.max(0,ev.clientY-y0);p.style.transform=`translateY(${dy}px)`;sh.style.background=`rgba(35,32,27,${Math.max(0,.4-dy/700)})`};
  const end=()=>{document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",end);document.removeEventListener("pointercancel",end);p.style.transition="transform .2s ease";
    if(dy>110||(dy>40&&Date.now()-t0<250)){p.style.transform="translateY(100%)";setTimeout(closeSheet,180)}else{p.style.transform="";sh.style.background=""}};
  document.addEventListener("pointermove",mv);document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end);try{g.setPointerCapture(e.pointerId)}catch(_){}});

/* ---------- Mensajes ---------- */
const MSG="id,sender,recipient,body,media_path,created_at,read_at,kind,edited_at,deleted_at",hhmm=d=>new Date(d).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"});
async function chatUrls(paths){const now=Date.now(),need=paths.filter(p=>{const x=csig.get(p);return!(x&&x.exp>now+300000)});
  if(need.length){const{data}=await sb.storage.from("chat").createSignedUrls(need,3600);(data||[]).forEach(x=>x.signedUrl&&csig.set(x.path,{u:x.signedUrl,exp:now+3600000}))}
  return p=>{const x=csig.get(p);return x&&x.u}}
function inboxSheet(){
  sheet(`<div class="ibx-h"><button class="ib" data-x="1" aria-label="Volver">${ic("back")}</button><b translate="no">${esc((me&&me.username)||"Mensajes")}</b><button class="ib" id="bn2" aria-label="Notificaciones">${ic("bell")}</button></div><input id="mq" class="sbx" type="search" placeholder="Buscar" autocomplete="off"><div class="ibx-t"><b>Mensajes</b></div><div id="cl"><div class="empty">Cargando…</div></div>`,1);
  let h;$("#mq").addEventListener("input",()=>{clearTimeout(h);h=setTimeout(findPeople,350)});loadInbox()}
async function findPeople(){const q=$("#mq");if(!q)return;const t=q.value.trim().replace(/[%,()*]/g,"").replace(/^@/,"");if(!t)return loadInbox();
  const{data}=await sb.from("profiles").select("id,username,display_name,avatar_path").neq("id",me.id).or(`username.ilike.%${t}%,display_name.ilike.%${t}%`).limit(10);
  const c=$("#cl");if(!c||!$("#mq").value.trim())return;
  c.innerHTML=(data||[]).map(u=>`<button class="crow" data-ch="${u.id}">${ava(u)}<span class="cb"><b>${esc(u.display_name)}</b><span class="pv">@${esc(u.username)}</span></span></button>`).join("")||'<div class="empty"><b>Sin resultados</b></div>'}
const PCRE=/(?:^|\s)\S*#p=([0-9a-f-]{36})\s*$/i;
let INB=null,CHC={};
async function fetchInbox(){const{data,error}=await sb.rpc("my_conversations");if(error)throw error;const L=(data||[]).sort((a,b)=>new Date(b.o_at)-new Date(a.o_at)),pm=await profMap(L.map(x=>x.o_id));return INB={at:Date.now(),L,pm}}
function inboxRender(D){const c=$("#cl");if(!c||($("#mq")&&$("#mq").value.trim()))return;
  const prev=x=>CUTS[x.o_id]&&Date.parse(x.o_at)<=Date.parse(CUTS[x.o_id])?"Chat vacío":x.o_deleted?"Mensaje eliminado":x.o_kind==="sticker"?ic("stk")+" Sticker":x.o_kind==="audio"?ic("mic")+" Audio":x.o_media&&!x.o_body?ic("img")+" Foto":PCRE.test(x.o_body||"")?ic("img")+" Publicación":esc(x.o_body);
  c.innerHTML=D.L.length?D.L.map(x=>{const u=D.pm[x.o_id]||{display_name:"Usuario"},n=Number(x.o_unread)||0;
    return `<button class="crow" data-ch="${x.o_id}">${ava(u)}<span class="cb"><b class="${n?"unr":""}">${esc(u.display_name)}</b><span class="pv${n?" bold":""}">${x.o_mine?"Tú: ":""}${prev(x)} · ${rel(x.o_at)}</span></span>${n?`<i class="udot" aria-label="${n} sin leer"></i>`:""}</button>`}).join(""):'<div class="empty"><b>Todavía no hay mensajes</b>Busca a alguien arriba para escribirle.</div>'}
async function loadInbox(){if(INB)inboxRender(INB);
  try{const q=await sb.from("chat_prefs").select("other,cleared_at,ttl").eq("owner",me.id);CUTS=Object.fromEntries((q.data||[]).map(x=>[x.other,cutOf(x)]));const D=await fetchInbox();inboxRender(D)}
  catch(error){const c=$("#cl");if(c&&!INB)c.innerHTML=`<div class="empty"><b>No se pudo cargar</b>${esc(ERR(error))}</div>`}}
let REPLY_OK=null;
async function replyCheck(){if(REPLY_OK!==null)return REPLY_OK;try{const{error}=await sb.from("messages").select("reply_to").limit(1);REPLY_OK=!error}catch(e){REPLY_OK=false}return REPLY_OK}
const msgSel=()=>REPLY_OK?MSG+",reply_to":MSG;
async function chatCut(id){const{data}=await sb.from("chat_prefs").select("cleared_at,ttl").eq("owner",me.id).eq("other",id).limit(1),x=data&&data[0];return cutOf(x)}
function cutOf(x){const t=x?Math.max(x.cleared_at?Date.parse(x.cleared_at):0,x.ttl?Date.now()-x.ttl*36e5:0):0;return new Date(t).toISOString()}
let CUTS={};
async function chatPref(id,v){const{error}=await sb.from("chat_prefs").upsert({owner:me.id,other:id,...v},{onConflict:"owner,other"});if(error)return T("No se pudo. ¿Corriste el SQL del paso 16?");closeMm();delete CHC[id];T("Listo");openChat(id)}
async function openChat(id){const[pm]=await Promise.all([profMap([id]),replyCheck()]),u=pm[id];if(!u)return T("Usuario no encontrado");
  sheet(`<div class="chh"><button class="ib" data-mb="1" aria-label="Volver">${ic("back")}</button><button class="wb chn" data-cu="${id}" aria-label="Ver perfil">${ava(u)}<span class="chn2"><b>${esc(u.display_name)}</b><small>@${esc(u.username||"")}</small></span></button><button class="ib" id="cmore" aria-label="Más opciones">${ic("dots")}</button></div><div class="ml" id="ml"><div class="empty">Cargando…</div></div><div class="eb" id="eb" hidden><span>Editando mensaje</span><button class="btn ghost" data-ex="1">Cancelar</button></div><div class="eb" id="rpl" hidden><span id="rplt"></span><button class="btn ghost" data-rplx="1">Cancelar</button></div><div class="cin cinp" id="cin"><input id="cf" type="file" accept="image/*" hidden><input id="cc" type="file" accept="image/*" capture="environment" hidden><button class="ib" id="ccam" aria-label="Cámara">${ic("cam")}</button><input id="ct" maxlength="1000" placeholder="Enviar mensaje…" autocomplete="off"><button class="ib" id="cm" aria-label="Grabar audio">${ic("mic")}</button><button class="ib" id="cgal" aria-label="Foto de la galería">${ic("img")}</button><button class="ib" id="cstk" aria-label="Stickers">${ic("stk")}</button><button class="btn sendb" id="cx" hidden aria-label="Enviar">${ic("send")}</button></div><div class="rbar" id="rbar" hidden><i class="rdot"></i><b id="rtm">0:00</b><span style="flex:1"></span><button class="btn ghost" id="rcx">Cancelar</button><button class="btn" id="rok">Enviar audio</button></div>`,1);
  $("#sh .panel").classList.add("chat");chat={id,u,m:[],edit:null,reply:null};bgApply();{const cc=CHC[id];if(cc&&Date.now()-cc.at<180000){chat.m=cc.m.slice();renderChat()}}
  $("#ct").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();sendMsg()}});
  $("#ct").addEventListener("input",cinUi);
  $("#cf").addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";if(f)sendMsg(f)});
  $("#cc").addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";if(f)sendMsg(f)});
  const ml=$("#ml");let lp=null,lx=0,ly=0;
  ml.addEventListener("pointerdown",e=>{const b=e.target.closest(".bb[data-mid]");if(!b||e.target.closest("audio"))return;lx=e.clientX;ly=e.clientY;clearTimeout(lp);lp=setTimeout(()=>{lp=null;msgMenu(b.dataset.mid)},450)});
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>ml.addEventListener(ev,()=>{clearTimeout(lp);lp=null}));
  ml.addEventListener("pointermove",e=>{if(lp&&(Math.abs(e.clientX-lx)>10||Math.abs(e.clientY-ly)>10)){clearTimeout(lp);lp=null}});
  ml.addEventListener("contextmenu",e=>{if(e.target.closest(".bb[data-mid]"))e.preventDefault()});
  const cut=await chatCut(id);if(!chat||chat.id!==id)return;chat.cut=cut;
  const{data,error}=await sb.from("messages").select(msgSel()).or(`and(sender.eq.${me.id},recipient.eq.${id}),and(sender.eq.${id},recipient.eq.${me.id})`).gt("created_at",cut).order("created_at",{ascending:false}).limit(80);
  if(!chat||chat.id!==id)return;
  if(error){$("#ml").innerHTML=`<div class="empty"><b>No se pudo cargar</b>${esc(ERR(error))}</div>`;return}
  chat.more=(data||[]).length===80;chat.m=(data||[]).reverse();if(chat.m[0])chat.old=chat.m[0].created_at;const hs=await hiddenSet(chat.m.map(x=>x.id));if(!chat||chat.id!==id)return;chat.m=chat.m.filter(x=>!hs.has(x.id));CHC[id]={at:Date.now(),m:chat.m.slice()};await renderChat();sb.rpc("mark_messages_read",{p_other:id}).then(bdot)}
function cinUi(){const t=$("#ct");if(!t||!chat)return;const ed=!!chat.edit,has=t.value.trim().length>0||ed;$("#cx").hidden=!has;["cm","cgal","cstk","ccam"].forEach(i=>{const e=$("#"+i);if(e)e.hidden=has});const cx=$("#cx");if(ed){cx.textContent="Guardar";cx.classList.remove("sendb")}else{cx.innerHTML=ic("send");cx.classList.add("sendb")}}
/* responder a un mensaje */
function setReply(id){const m=chat&&chat.m.find(x=>x.id===id);if(!m)return;closeMm();chat.reply=id;const b=$("#rpl");if(b)b.hidden=false;const t=$("#rplt");if(t)t.textContent="Respondiendo a "+(m.sender===me.id?"ti":chat.u.display_name);const i=$("#ct");if(i)i.focus()}
function clearReply(){if(!chat)return;chat.reply=null;const b=$("#rpl");if(b)b.hidden=true}
function quoteHtml(m){const q=chat&&chat.m.find(x=>x.id===m.reply_to),mine=m.sender===me.id,nm=esc(chat.u.display_name),qs=q?q.sender:null;
  const lbl=mine?(qs===me.id?"Respondiste a tu mensaje":"Respondiste a "+nm):(qs===me.id?nm+" respondió a ti":nm+" respondió a su mensaje");
  const who=q?(q.sender===me.id?"Tú":nm):"",tx=!q||q.deleted_at?"Mensaje no disponible":q.kind==="sticker"?"Sticker":q.kind==="audio"?"Audio":PCRE.test(q.body||"")?"Publicación":q.media_path&&!q.body?"Foto":esc((q.body||"").slice(0,80));
  return `<div class="rl">${lbl}</div><button class="qt" data-qj="${m.reply_to}"><b>${who}</b><span>${tx}</span></button>`}
/* menú ⋯ del chat */
function chatMenu(){if(!chat)return;closeMm();const id=chat.id,d=document.createElement("div");d.className="mm";d.id="mm";
  d.innerHTML=`<div class="mmc"><b>${esc(chat.u.display_name)}</b><button class="btn ghost" data-cu="${id}">Ver perfil</button><button class="btn ghost" data-cbg="1">Fondo del chat</button>${muted.has(id)?`<button class="btn ghost" data-um="${id}">Dejar de silenciar</button>`:`<button class="btn ghost" data-mu="${id}">Silenciar</button>`}<button class="btn ghost" data-bl="${id}">Bloquear</button><button class="btn ghost" data-ru="${id}">Denunciar</button><button class="btn ghost" data-mx="1">Cancelar</button></div>`;
  const box=d.querySelector(".mmc");
  for(const[txt,v]of[["Vaciar chat (solo para mí)",null],["Borrar cada día",24],["Borrar cada semana",168],["No borrar automáticamente",0]]){const b=document.createElement("button");b.className="btn ghost";b.textContent=txt;
    b.onclick=e=>{e.stopPropagation();if(v!==0&&!b.dataset.ok){b.dataset.ok=1;b.textContent="Tocá otra vez para confirmar";return}chatPref(id,v===null?{cleared_at:new Date().toISOString()}:{ttl:v})};box.appendChild(b)}
  d.addEventListener("click",e=>{if(e.target===d)closeMm()});$("#sh .panel").appendChild(d)}
/* fondos del chat (se guardan en este teléfono, por chat) */
const BGP={heart:["Corazones","#FFE3EA",["💗","💕","🩷"]],flower:["Flores","#FFF3D6",["🌸","🌼","🌷"]],dog:["Perros","#E8F1FF",["🐶","🦴","🐕"]],spider:["Arañas","#1B1B22",["🕷️","🕸️"]],cat:["Gatos","#F3E9FF",["🐱","🐾"]],star:["Estrellas","#14183A",["✨","⭐","🌙"]],food:["Comida","#FFEFD9",["🍕","🍔","🍟"]],ball:["Fútbol","#E3F7E6",["⚽","🏆"]],sea:["Mar","#DDF4FF",["🌊","🐚","🐠"]],music:["Música","#EFEAFF",["🎵","🎧"]]};
const BGC=["#F6F3EC","#FFE3EA","#FFF3D6","#E3F7E6","#DDF4FF","#EFEAFF","#2B2B33","#14183A","#1F3D2B","#4A1F2E"],BGT={};
function bgTile(k){if(BGT[k])return BGT[k];const em=BGP[k][2],c=document.createElement("canvas");c.width=c.height=180;const x=c.getContext("2d");
  x.font="34px 'Apple Color Emoji','Noto Color Emoji',system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.globalAlpha=.6;
  [[45,45],[135,70],[75,135],[150,155],[22,120]].forEach((p,i)=>{x.save();x.translate(p[0],p[1]);x.rotate((i%2?1:-1)*.25);x.fillText(em[i%em.length],0,0);x.restore()});
  return BGT[k]=c.toDataURL("image/png")}
const bgKey=()=>"tika_cbg_"+me.id+"_"+chat.id;
function bgGet(){try{return JSON.parse(localStorage.getItem(bgKey())||"null")}catch(e){return null}}
function bgApply(){const pn=document.querySelector("#sh .panel.chat");if(!pn||!chat)return;const b=bgGet();pn.style.background="";pn.classList.toggle("hasbg",!!b);if(!b)return;
  if(b.t==="c")pn.style.backgroundColor=b.v;
  else if(b.t==="p"&&BGP[b.v]){pn.style.backgroundColor=BGP[b.v][1];pn.style.backgroundImage=`url(${bgTile(b.v)})`;pn.style.backgroundSize="150px"}
  else if(b.t==="i"){pn.style.backgroundImage=`url("${b.v}")`;pn.style.backgroundSize="cover";pn.style.backgroundPosition="center"}}
function bgSet(b){try{if(b)localStorage.setItem(bgKey(),JSON.stringify(b));else localStorage.removeItem(bgKey())}catch(e){T("No se pudo guardar el fondo")}bgApply()}
function bgSheet(){if(!chat)return;closeMm();const d=document.createElement("div");d.className="mm";d.id="mm";
  d.innerHTML=`<div class="mmc"><b>Fondo del chat</b><small class="u">Solo lo ves tú, en este teléfono.</small><div class="bgg">${BGC.map(c=>`<button class="bgs" data-bgc="${c}" style="background:${c}" aria-label="Color"></button>`).join("")}</div><div class="bgg bgp">${Object.keys(BGP).map(k=>`<button class="bgs" data-bgp="${k}" style="background-color:${BGP[k][1]};background-image:url(${bgTile(k)});background-size:80px" aria-label="${BGP[k][0]}"><span>${BGP[k][0]}</span></button>`).join("")}</div><button class="btn ghost" id="bgimg">Elegir imagen de la galería</button><input id="bgf" type="file" accept="image/*" hidden><button class="btn ghost" data-bgc="">Quitar fondo</button><button class="btn" data-mx="1">Listo</button></div>`;
  d.addEventListener("click",e=>{if(e.target===d)closeMm()});$("#sh .panel").appendChild(d);
  $("#bgf").addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{const bl=await img(f,900,.7),r=new FileReader();r.onload=()=>{if(String(r.result).length>1800000)return T("La imagen es muy pesada, elige otra");bgSet({t:"i",v:r.result})};r.readAsDataURL(bl)}catch(err){T("No se pudo leer la imagen")}})}
/* publicaciones enviadas por mensaje */
async function hydratePc(ml,keep){const els=[...ml.querySelectorAll(".pcard[data-pcv]:not([data-ok])")];if(!els.length)return;const ids=[...new Set(els.map(e=>e.dataset.pcv))];
  const{data}=await sb.from("posts").select("id,author,kind,body,media_path,thumb_path").in("id",ids),L=data||[],tp=p=>p.thumb_path||(p.kind==="post"?p.media_path:null);
  const[pm,url]=await Promise.all([profMap(L.map(p=>p.author)),signed([...new Set(L.map(tp).filter(Boolean))])]),by=Object.fromEntries(L.map(p=>[p.id,p]));
  els.forEach(e=>{const p=by[e.dataset.pcv];e.dataset.ok="1";if(!p){e.removeAttribute("data-pcv");e.innerHTML='<span class="u">Publicación no disponible</span>';return}
    const u=pm[p.author]||{},th=url(tp(p));e.innerHTML=`${th?`<img src="${th}" alt="">`:""}<span class="pci"><b>${esc(u.display_name||u.username||"")}</b><span>${esc((p.body||(p.kind==="video"?"Video":"Publicación")).slice(0,90))}</span></span>`});
  if(keep&&ml.isConnected)ml.scrollTop=ml.scrollHeight}
/* botón Enviar: mandar una publicación por mensaje privado (como Instagram) */
let shCtx=null;
const shLink=()=>SITE+"#p="+shCtx.pid;
async function shareSheet(pid){shCtx={pid,sel:new Set(),map:{}};
  sheet(`<div class="shs"><input id="shq" class="sbx" type="search" placeholder="Buscar" autocomplete="off"><div class="shg" id="shl"><div class="empty">Cargando…</div></div><div class="shq" id="shqs" hidden><input id="shn" maxlength="300" placeholder="Escribe un mensaje…" autocomplete="off"><button class="btn" id="shgo">Enviar</button></div><div class="sho" id="sho"><button data-shc="1"><span>${ic("link")}</span>Copiar enlace</button><button data-shw="1"><span class="wa">${ic("chat")}</span>WhatsApp</button><button data-sh="${pid}"><span>${ic("share")}</span>Compartir</button></div></div>`);
  let h;$("#shq").addEventListener("input",()=>{clearTimeout(h);h=setTimeout(shList,300)});shList()}
async function shList(){const q=$("#shq");if(!q||!shCtx)return;const t=q.value.trim().replace(/[%,()*]/g,"").replace(/^@/,"");let L=[];
  if(t){const{data}=await sb.from("profiles").select("id,username,display_name,avatar_path").neq("id",me.id).or(`username.ilike.%${t}%,display_name.ilike.%${t}%`).limit(15);L=data||[]}
  else{const{data}=await sb.rpc("my_conversations"),ids=[...new Set([...(data||[]).sort((a,b)=>new Date(b.o_at)-new Date(a.o_at)).map(x=>x.o_id),...Object.keys(fmap).filter(k=>fmap[k]==="accepted")])].filter(x=>x!==me.id).slice(0,30),pm=await profMap(ids);L=ids.map(i=>pm[i]).filter(Boolean)}
  const c=$("#shl");if(!c||!$("#shq")||$("#shq").value.trim()!==t)return;
  L.forEach(u=>shCtx.map[u.id]=u);
  c.innerHTML=L.map(u=>`<button class="shi${shCtx.sel.has(u.id)?" on":""}" data-shs="${u.id}">${ava(u)}<i class="chk">✓</i><span>${esc(u.display_name)}</span></button>`).join("")||'<div class="empty" style="grid-column:1/-1"><b>Sin resultados</b>Busca a alguien por su nombre.</div>'}
function shToggle(id,btn){if(!shCtx)return;if(shCtx.sel.has(id))shCtx.sel.delete(id);else shCtx.sel.add(id);btn.classList.toggle("on",shCtx.sel.has(id));shFoot()}
function shFoot(){const n=shCtx.sel.size,a=$("#shqs"),b=$("#sho"),g=$("#shgo");if(a)a.hidden=!n;if(b)b.hidden=!!n;if(g)g.textContent=n>1?"Enviar por separado":"Enviar"}
async function shSend(){if(!shCtx||!shCtx.sel.size)return;const b=$("#shgo");b.disabled=true;const note=($("#shn").value||"").trim(),link=shLink(),bad=new Set();
  for(const uid of shCtx.sel){const rows=[{sender:me.id,recipient:uid,body:link}];if(note)rows.push({sender:me.id,recipient:uid,body:note});
    for(const r of rows){const{error}=await sb.from("messages").insert(r);if(error){bad.add(uid);break}}}
  if(bad.size){b.disabled=false;shCtx.sel=bad;document.querySelectorAll(".shi").forEach(x=>x.classList.toggle("on",bad.has(x.dataset.shs)));shFoot();return T(bad.size===1?"No se pudo enviar a esa persona (puede que no acepte mensajes).":"No se pudo enviar a "+bad.size+" personas. Las dejé marcadas para reintentar.")}
  closeSheet();T("Enviado")}
async function shCopy(){if(!shCtx)return;const l=shLink();try{await navigator.clipboard.writeText(l);T("Enlace copiado")}catch(e){prompt("Copia el enlace:",l)}}
function shWa(){if(!shCtx)return;window.open("https://wa.me/?text="+encodeURIComponent(shLink()),"_blank")}
/* mantener 2 s el botón + abre la cámara */
let bcT=null,bcLong=false,bcX=0,bcY=0;
document.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("#bc");bcLong=false;clearTimeout(bcT);bcT=null;if(!b||tab!==0||$("#sh"))return;bcX=e.clientX;bcY=e.clientY;
  bcT=setTimeout(()=>{bcT=null;bcLong=true;try{navigator.vibrate&&navigator.vibrate(25)}catch(_){}quickCam()},2000)},{passive:true});
document.addEventListener("pointermove",e=>{if(bcT&&(Math.abs(e.clientX-bcX)>14||Math.abs(e.clientY-bcY)>14)){clearTimeout(bcT);bcT=null}},{passive:true});
["pointerup","pointercancel"].forEach(ev=>document.addEventListener(ev,()=>{clearTimeout(bcT);bcT=null},{passive:true}));
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest("#bc"))e.preventDefault()});
function quickCam(){const i=document.createElement("input");i.type="file";i.accept="image/*,video/*";i.setAttribute("capture","environment");i.style.display="none";document.body.appendChild(i);
  i.addEventListener("change",()=>{const f=i.files&&i.files[0];i.remove();if(!f)return;createPage({file:f})});
  i.click()}
function bubble(m,url,last){const mine=m.sender===me.id,mc=mine?" me":"",tm=hhmm(m.created_at),seen=mine&&last&&m.id===last.id&&m.read_at?" · Visto":"";
  if(m.deleted_at)return `<div class="bb del${mc}" data-mid="${m.id}"><span>Mensaje eliminado</span><small>${tm}</small></div>`;
  const qt=m.reply_to?quoteHtml(m):"";
  if(m.kind==="sticker")return `<div class="bb st${mc}" data-mid="${m.id}">${qt}${mine?`<img class="stk" src="${url(m.media_path)||""}" alt="Sticker">`:`<button class="stkb" data-ast="${m.id}" aria-label="Sticker"><img class="stk" src="${url(m.media_path)||""}" alt="Sticker"></button>`}<small>${tm}${seen}</small></div>`;
  if(m.kind==="audio")return `<div class="bb${mc}" data-mid="${m.id}">${qt}<audio controls preload="metadata" src="${url(m.media_path)||""}"></audio><small>${tm}${seen}</small></div>`;
  const pcm=!m.media_path&&PCRE.exec(m.body||"");
  if(pcm)return `<div class="bb pc${mc}" data-mid="${m.id}">${qt}<button class="pcard" data-pcv="${pcm[1]}"><span class="u">Cargando publicación…</span></button><small>${tm}${seen}</small></div>`;
  return `<div class="bb${mc}" data-mid="${m.id}">${qt}${m.media_path?`<img src="${url(m.media_path)||""}" alt="Foto">`:""}${m.body?`<span>${esc(m.body)}</span>`:""}<small>${m.edited_at?"editado · ":""}${tm}${seen}</small></div>`}
async function renderChat(){if(!chat||!$("#ml"))return;const url=await chatUrls(chat.m.map(m=>m.media_path).filter(Boolean)),ml=$("#ml");if(!ml||!chat)return;
  const last=[...chat.m].reverse().find(m=>m.sender===me.id&&!m.deleted_at),keep=ml.scrollHeight-ml.scrollTop-ml.clientHeight<80||!ml.dataset.r;
  ml.innerHTML=chat.m.length?chat.m.map(m=>bubble(m,url,last)).join(""):'<div class="empty">Escribe el primer mensaje.</div>';ml.dataset.r="1";
  if(keep)ml.scrollTop=ml.scrollHeight;if(chat.more){const b=document.createElement("button");b.className="btn ghost";b.textContent="Ver mensajes anteriores";b.onclick=()=>olderMsgs(b);ml.prepend(b);ml.onscroll=()=>{if(ml.scrollTop<60&&b.isConnected&&!b.disabled&&ml.dataset.up)olderMsgs(b);ml.dataset.up="1"};if(keep)ml.scrollTop=ml.scrollHeight}
  hydratePc(ml,keep)}
async function olderMsgs(b){const c=chat;if(!c||!c.old)return;b.disabled=true;const id=c.id;
  const{data,error}=await sb.from("messages").select(msgSel()).or(`and(sender.eq.${me.id},recipient.eq.${id}),and(sender.eq.${id},recipient.eq.${me.id})`).gt("created_at",c.cut).lt("created_at",c.old).order("created_at",{ascending:false}).limit(80);
  if(chat!==c)return;if(error){b.disabled=false;return T(ERR(error))}
  const old=(data||[]).reverse(),hs=await hiddenSet(old.map(x=>x.id));if(chat!==c)return;
  c.more=old.length===80;if(old[0])c.old=old[0].created_at;c.m=old.filter(x=>!hs.has(x.id)).concat(c.m);
  const ml=$("#ml"),h=ml.scrollHeight,t=ml.scrollTop;await renderChat();ml.scrollTop=t+ml.scrollHeight-h}
/* menú al mantener presionado un mensaje */
function closeMm(){const d=$("#mm");if(d)d.remove()}
function msgMenu(id){const m=chat&&chat.m.find(x=>x.id===id);if(!m)return;const mine=m.sender===me.id,dl=!!m.deleted_at;closeMm();
  const d=document.createElement("div");d.className="mm";d.id="mm";
  d.innerHTML=`<div class="mmc"><b>Mensaje</b>${!dl&&REPLY_OK?`<button class="btn ghost" data-mrp="${id}">Responder</button>`:""}${!dl&&mine&&m.kind==="text"&&!m.media_path?`<button class="btn ghost" data-me="${id}">Editar</button>`:""}${!dl&&m.body?`<button class="btn ghost" data-mc="${id}">Copiar texto</button>`:""}<button class="btn ghost" data-mh="${id}">Eliminar solo para mí</button>${!dl&&mine?`<button class="btn ghost" data-md="${id}">Eliminar para las dos personas</button>`:""}<button class="btn ghost" data-mx="1">Cancelar</button></div>`;
  d.addEventListener("click",e=>{if(e.target===d)closeMm()});$("#sh .panel").appendChild(d)}
function msgEdit(id){const m=chat&&chat.m.find(x=>x.id===id);if(!m)return;closeMm();chat.edit=id;$("#eb").hidden=false;const t=$("#ct");t.value=m.body;cinUi();t.focus()}
function endEdit(){if(!chat)return;chat.edit=null;const e=$("#eb");if(e)e.hidden=true;const t=$("#ct");if(t)t.value="";cinUi()}
async function msgCopy(id){closeMm();const m=chat&&chat.m.find(x=>x.id===id);if(!m||!m.body)return;try{await navigator.clipboard.writeText(m.body);T("Texto copiado")}catch(e){prompt("Copia el texto:",m.body)}}
async function msgDel(id){closeMm();if(!confirm("¿Eliminar este mensaje para las dos personas? No se puede deshacer."))return;
  const{data,error}=await sb.rpc("delete_message",{p_id:id});if(error)return T(ERR(error));
  if(data)sb.storage.from("chat").remove([data]).catch(()=>{});
  const x=chat&&chat.m.find(y=>y.id===id);if(x){x.deleted_at=new Date().toISOString();x.body="";x.media_path=null}renderChat()}
async function sendMsg(file){const ta=$("#ct");if(!ta||!chat)return;
  if(chat.edit){const id=chat.edit,body=ta.value.trim();if(!body)return T("El mensaje no puede quedar vacío");
    const{data,error}=await sb.from("messages").update({body}).eq("id",id).select(MSG).single();if(error)return T(ERR(error));
    const x=chat.m.find(y=>y.id===id);if(x)Object.assign(x,data);endEdit();renderChat();return}
  const body=ta.value.trim();if(!body&&!file)return;const to=chat.id,row={sender:me.id,recipient:to,body};if(chat.reply&&REPLY_OK)row.reply_to=chat.reply;ta.value="";cinUi();
  try{if(file){const p=`${me.id}/${crypto.randomUUID()}.jpg`,{error}=await sb.storage.from("chat").upload(p,await img(file,1280,.8),{contentType:"image/jpeg"});if(error)throw error;row.media_path=p}
    await insMsg(row,to);clearReply()}
  catch(e){if($("#ct")){$("#ct").value=body;cinUi()}T(dmErr(e))}}
const dmErr=e=>/row-level security|42501/i.test((e&&e.message)||"")?"No puedes escribirle a esta persona por su configuración de mensajes.":ERR(e);
async function insMsg(row,to){const{data,error}=await sb.from("messages").insert(row).select(msgSel()).single();if(error)throw error;if(chat&&chat.id===to){chat.m.push(data);CHC[to]={at:Date.now(),m:chat.m.slice()};renderChat()}}
/* ---- audios ---- */
const rfmt=ms=>{const t=Math.floor(ms/1000);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
function recUi(on){const a=$("#cin"),b=$("#rbar");if(a)a.hidden=on;if(b)b.hidden=!on}
async function recStart(){if(rec||!chat)return;
  if(!navigator.mediaDevices||!window.MediaRecorder)return T("Tu navegador no permite grabar audios");
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return T("Para grabar audios permite el micrófono")}
  const mt=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg;codecs=opus"].find(t=>MediaRecorder.isTypeSupported(t))||"";
  let mr;try{mr=new MediaRecorder(st,mt?{mimeType:mt}:undefined)}catch(e){st.getTracks().forEach(t=>t.stop());return T("No se pudo iniciar la grabación")}
  const r={mr,st,ch:[],t0:Date.now(),send:false,to:chat.id,iv:null};rec=r;
  mr.ondataavailable=e=>{if(e.data&&e.data.size)r.ch.push(e.data)};
  mr.onstop=()=>recDone(r);
  r.iv=setInterval(()=>{const t=$("#rtm");if(t)t.textContent=rfmt(Date.now()-r.t0);if(Date.now()-r.t0>=90000)recStop(true)},250);
  mr.start();recUi(true)}
function recStop(send){if(!rec)return;rec.send=!!send;try{rec.mr.state!=="inactive"&&rec.mr.stop()}catch(e){recDone(rec)}}
async function recDone(r){clearInterval(r.iv);r.st.getTracks().forEach(t=>t.stop());if(rec===r)rec=null;recUi(false);
  if(!r.send||!r.ch.length)return;if(Date.now()-r.t0<900)return T("El audio es muy corto");
  const type=((r.mr.mimeType||r.ch[0].type||"audio/webm").split(";")[0]),blob=new Blob(r.ch,{type}),ext=type.includes("mp4")||type.includes("aac")?"m4a":type.includes("ogg")?"ogg":"webm";
  if(blob.size>5*1048576)return T("El audio es demasiado largo");
  try{const p=`${me.id}/${crypto.randomUUID()}.${ext}`,{error}=await sb.storage.from("chat").upload(p,blob,{contentType:type});if(error)throw error;
    await insMsg({sender:me.id,recipient:r.to,body:"",media_path:p,kind:"audio"},r.to)}catch(e){T(dmErr(e))}}
/* ---- stickers ---- */
function mkSticker(f){return new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(f);
  i.onload=()=>{const S=512,pd=14,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d"),s0=Math.min(i.width,i.height),sx=(i.width-s0)/2,sy=(i.height-s0)/2,
    rr=(a,b,w,h,q)=>{x.beginPath();x.moveTo(a+q,b);x.arcTo(a+w,b,a+w,b+h,q);x.arcTo(a+w,b+h,a,b+h,q);x.arcTo(a,b+h,a,b,q);x.arcTo(a,b,a+w,b,q);x.closePath()};
    x.shadowColor="rgba(0,0,0,.28)";x.shadowBlur=10;x.fillStyle="#fff";rr(pd,pd,S-2*pd,S-2*pd,110);x.fill();x.shadowBlur=0;
    x.save();rr(pd+12,pd+12,S-2*pd-24,S-2*pd-24,98);x.clip();x.drawImage(i,sx,sy,s0,s0,pd+12,pd+12,S-2*pd-24,S-2*pd-24);x.restore();
    URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(new Error("No se pudo crear el sticker")),"image/png")};
  i.onerror=()=>rej(new Error("No se pudo leer la imagen. Usa JPG, PNG o WebP."));i.src=u})}
function stkMenu(mid){if(!chat)return;closeMm();const d=document.createElement("div");d.className="mm";d.id="mm";
  d.innerHTML=`<div class="mmc"><b>Sticker</b><button class="btn" data-asa="${mid}">Añadir a mis stickers</button><button class="btn ghost" data-mx="1">Cancelar</button></div>`;
  d.addEventListener("click",e=>{if(e.target===d)closeMm()});$("#sh .panel").appendChild(d)}
async function addSticker(mid){closeMm();const m=chat&&chat.m.find(x=>x.id===mid);if(!m||!m.media_path)return;
  try{const{data:bl,error:e1}=await sb.storage.from("chat").download(m.media_path);if(e1||!bl)throw e1||new Error("No se pudo leer el sticker");
    const hx=[...new Uint8Array(await crypto.subtle.digest("SHA-256",await bl.arrayBuffer()))].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,32),dst=`${me.id}/s-${hx}.png`;
    const ya=await sb.from("stickers").select("id").eq("owner",me.id).eq("path",dst).limit(1);if(ya.data&&ya.data.length)return T("Ya tienes este sticker");
    let{error:e2}=await sb.storage.from("chat").upload(dst,bl,{contentType:"image/png"});if(e2&&/exist|duplicate/i.test(e2.message||""))e2=null;if(e2)throw e2;
    const r=await sb.from("stickers").insert({owner:me.id,path:dst});if(r.error)throw r.error;T("Sticker añadido a tu colección")}
  catch(e){T(/sticker_limit/i.test((e&&e.message)||"")?"Llegaste al máximo de 60 stickers. Borra alguno.":ERR(e))}}
async function stkSheet(){if(!chat)return;closeMm();const d=document.createElement("div");d.className="mm";d.id="mm";
  d.innerHTML=`<div class="mmc"><div class="ph-h"><b>Stickers</b><button class="btn ghost" data-mx="1">Cerrar</button></div><div class="stg" id="stg"><div class="empty">Cargando…</div></div><input id="sti" type="file" accept="image/*" hidden><button class="btn" id="stn">Crear sticker con una foto</button></div>`;
  d.addEventListener("click",e=>{if(e.target===d)closeMm()});$("#sh .panel").appendChild(d);loadStk()}
async function loadStk(){const g=$("#stg");if(!g)return;const{data,error}=await sb.from("stickers").select("id,path").eq("owner",me.id).order("created_at",{ascending:false}).limit(60);
  if(!$("#stg"))return;if(error){g.innerHTML=`<div class="empty"><b>No se pudo cargar</b>${esc(ERR(error))}</div>`;return}
  const L=data||[],url=await chatUrls(L.map(x=>x.path));if(!$("#stg"))return;
  g.innerHTML=L.map(x=>`<div class="stc"><button data-ss="${x.id}" data-sp="${esc(x.path)}" aria-label="Enviar sticker"><img src="${url(x.path)||""}" alt="Sticker"></button><button class="sx" data-sd="${x.id}" data-sp="${esc(x.path)}" aria-label="Borrar sticker">×</button></div>`).join("")||'<div class="empty"><b>Todavía no tienes stickers</b>Crea uno con una foto de tu galería.</div>'}
async function newSticker(f){const b=$("#stn");if(b)b.disabled=true;try{const p=`${me.id}/s-${crypto.randomUUID()}.png`,{error}=await sb.storage.from("chat").upload(p,await mkSticker(f),{contentType:"image/png"});if(error)throw error;
    const r=await sb.from("stickers").insert({owner:me.id,path:p});if(r.error){sb.storage.from("chat").remove([p]).catch(()=>{});throw r.error}T("Sticker creado");loadStk()}
  catch(e){T(/sticker_limit/i.test((e&&e.message)||"")?"Llegaste al máximo de 60 stickers. Borra alguno.":ERR(e))}finally{const b2=$("#stn");if(b2)b2.disabled=false}}
async function sendSticker(path){if(!chat)return;const to=chat.id;closeMm();try{const dst=`${me.id}/${crypto.randomUUID()}.png`,{error}=await sb.storage.from("chat").copy(path,dst);if(error)throw error;
    await insMsg({sender:me.id,recipient:to,body:"",media_path:dst,kind:"sticker"},to)}catch(e){T(dmErr(e))}}
async function delSticker(id,path){if(!confirm("¿Borrar este sticker?"))return;const{error}=await sb.from("stickers").delete().eq("id",id);if(error)return T(ERR(error));sb.storage.from("chat").remove([path]).catch(()=>{});loadStk()}
document.addEventListener("change",e=>{const i=e.target;if(i&&i.id==="sti"){const f=i.files[0];i.value="";if(f)newSticker(f)}});
function onMsg(m){if(chat&&chat.id===m.sender){if(!chat.m.some(x=>x.id===m.id)){chat.m.push(m);renderChat()}sb.rpc("mark_messages_read",{p_other:m.sender});return}
  bdot();if($("#cl"))loadInbox();else T("Nuevo mensaje")}
function onUpd(m){const o=m.sender===me.id?m.recipient:m.sender;if($("#cl"))loadInbox();if(!chat||chat.id!==o)return;const x=chat.m.find(y=>y.id===m.id);if(x){Object.assign(x,m);renderChat()}}
function rt(){if(rtc||!me)return;const f=(ev,t,col)=>({event:ev,schema:"public",table:t,filter:`${col}=eq.${me.id}`});
  rtc=sb.channel("tika-"+me.id).on("postgres_changes",f("INSERT","messages","recipient"),p=>onMsg(p.new)).on("postgres_changes",f("UPDATE","messages","sender"),p=>onUpd(p.new)).on("postgres_changes",f("UPDATE","messages","recipient"),p=>onUpd(p.new)).on("postgres_changes",f("INSERT","notifications","user_id"),()=>bdot()).subscribe()}

/* ---------- Tickets (modo de prueba) ---------- */
const TC={gris:"#8E959C",verde:"#2E9E5B",rojo:"#E5484D",dorado:"#E0A100"},ars=n=>"$"+Number(n).toLocaleString("es-AR"),tdot=c=>`<i class="tkd" style="background:${TC[c]||"var(--acc)"}"></i>`;
async function walletData(){const[t,w]=await Promise.all([tiersC?{data:tiersC}:sb.from("ticket_tiers").select("code,name,price_ars").order("price_ars"),sb.from("ticket_wallet").select("tier,qty").eq("user_id",me.id)]);
  if(t.data)tiersC=t.data;return{tiers:tiersC||[],qty:Object.fromEntries((w.data||[]).map(x=>[x.tier,x.qty]))}}
async function ticketSheet(){const{tiers,qty}=await walletData();
  sheet(`${hd("Tickets")}<p class="er ok" style="min-height:0">Modo de prueba: por ahora no se cobra dinero real.</p>${tiers.map(t=>`<div class="srow"><span><b>${tdot(t.code)}${esc(t.name)}</b><small>${ars(t.price_ars)} · Tienes ${qty[t.code]||0}</small></span><button class="btn" data-bt="${t.code}">Comprar</button></div>`).join("")}<small class="u">Los tickets se donan con el botón de ticket de cada publicación o video.</small>`)}
async function buyTicket(code,btn){btn.disabled=true;const{error}=await sb.rpc("test_buy_ticket",{p_tier:code});btn.disabled=false;if(error)return T(ERR(error));T("Ticket agregado (prueba)");ticketSheet()}
async function donateSheet(pid){const{tiers,qty}=await walletData();
  sheet(`${hd("Donar un ticket")}<p class="u" style="margin:0">Elige qué ticket quieres donar. Se descuenta de tu saldo.</p>${tiers.map(t=>{const n=qty[t.code]||0;return `<div class="srow"><span><b>${tdot(t.code)}${esc(t.name)}</b><small>${ars(t.price_ars)} · Tienes ${n}</small></span>${n?`<button class="btn" data-dt="${t.code}" data-p="${pid}">Elegir</button>`:'<button class="btn ghost" data-tb="1">Comprar</button>'}</div>`}).join("")}`)}
function confirmDonate(pid,code){const t=(tiersC||[]).find(x=>x.code===code)||{name:code,price_ars:0};
  sheet(`${hd("Confirmar donación")}<p style="margin:0">Vas a donar <b>1 ticket ${esc(t.name)}</b> (${ars(t.price_ars)}) a esta publicación. No se puede deshacer.</p><div class="srow"><span><b>Donar de forma anónima</b><small>${me.anon_tickets?"La persona no verá tu nombre.":"La persona verá tu nombre."}</small></span><button class="sw ${me.anon_tickets?"on":""}" role="switch" aria-checked="${!!me.anon_tickets}" aria-label="Donar de forma anónima" id="dan" data-p="${pid}" data-tier="${code}"></button></div><button class="btn" id="dok" data-p="${pid}" data-tier="${code}">Confirmar donación</button><button class="btn ghost" data-dd="${pid}">Volver</button>`)}
async function toggleAnon(pid,code){const v=!me.anon_tickets,{error}=await sb.from("profiles").update({anon_tickets:v}).eq("id",me.id);if(error)return T(ERR(error));me.anon_tickets=v;confirmDonate(pid,code)}
async function doDonate(pid,code){const b=$("#dok");if(b)b.disabled=true;const{error}=await sb.rpc("donate_ticket",{p_post:pid,p_tier:code});if(error){if(b)b.disabled=false;return T(ERR(error))}
  closeSheet();cache={};T("¡Ticket donado!");document.querySelectorAll(`[data-p="${pid}"][data-r="ticket"]`).forEach(x=>{x.innerHTML=ic("tk")+((parseInt(x.textContent)||0)+1);x.classList.add("on")})}

/* ---------- Seguridad: denunciar, bloquear, moderar, soporte, eliminar cuenta ---------- */
const RL={acoso:"Acoso",amenazas:"Amenazas",estafa:"Estafa o fraude",ilegal:"Contenido ilegal",spam:"Spam",otro:"Otro motivo"},TL={post:"Publicación",comment:"Comentario",user:"Usuario"},SUPPORT_EMAIL="";
function postMenu(pid){const p=pmap[pid];if(!p)return;const u=p.profiles||{};
  sheet(`${hd("Opciones")}<button class="btn ghost${p.sv?" on":""}" data-r="save" data-p="${pid}">${p.sv?"Quitar de guardados":"Guardar"}</button><button class="btn ghost" data-sh="${pid}">Compartir enlace</button>${p.author===me.id?`<button class="btn ghost" data-edp="${pid}">Editar texto</button><button class="btn ghost" data-delp="${pid}">Eliminar publicación</button>`:`<button class="btn ghost" data-rp="${pid}">Denunciar publicación</button><button class="btn ghost" data-bl="${p.author}">Bloquear a @${esc(u.username)}</button>`}`)}
function userMenu(id){sheet(`${hd("Opciones")}<button class="btn ghost" data-ru="${id}">Denunciar usuario</button>${muted.has(id)?`<button class="btn ghost" data-um="${id}">Dejar de silenciar</button>`:`<button class="btn ghost" data-mu="${id}">Silenciar</button>`}<button class="btn ghost" data-bl="${id}">Bloquear</button>`)}
function delPostSheet(pid){sheet(`${hd("Eliminar publicación")}<p style="margin:0">¿Eliminar esta publicación? Se borra junto con sus comentarios y no se puede deshacer.</p><button class="btn" data-dpok="${pid}">Eliminar</button><button class="btn ghost" data-x="1">Cancelar</button>`)}
async function delPost(pid){const p=pmap[pid]||{},{error}=await sb.from("posts").delete().eq("id",pid);if(error)return T(ERR(error));
  const fs=[p.media_path,p.thumb_path,...(p.extra||[])].filter(Boolean);if(fs.length)sb.storage.from("media").remove(fs).catch(()=>{});
  closeSheet();cache={};pc={};T("Publicación eliminada");show(tab)}
function reportSheet(type,id){rpt={type,id,reason:""};
  sheet(`${hd("Denunciar")}<p class="u" style="margin:0">¿Qué pasa con esto? Elige un motivo.</p><div class="rl">${Object.entries(RL).map(([k,v])=>`<button class="btn ghost" data-rr="${k}">${v}</button>`).join("")}</div><small class="u">Contenido ilegal incluye abuso a menores. Si hay peligro inmediato, llama a emergencias.</small><textarea id="rd" maxlength="300" placeholder="Detalles (opcional)"></textarea><p class="er" id="er"></p><button class="btn" id="rsend">Enviar denuncia</button>`)}
async function sendReport(){if(!rpt||!rpt.reason)return er("Elige un motivo.");const t=rpt.type,id=rpt.id,row={reporter:me.id,reason:rpt.reason,details:$("#rd").value.trim()};row[t==="post"?"post_id":t==="comment"?"comment_id":"user_id"]=id;
  const{error}=await sb.from("reports").insert(row);if(error&&error.code!=="23505")return er(ERR(error));
  const au=t==="post"?(pmap[id]||{}).author:t==="comment"?cmeta[id]:id,can=au&&au!==me.id;
  sheet(`${hd("Gracias")}<p style="margin:0">Recibimos tu denuncia y la vamos a revisar.${can?" Mientras tanto, puedes bloquear a esta persona.":""}</p>${can?`<button class="btn" data-bl="${au}">Bloquear</button>`:""}`)}
async function blockSheet(uid){const pm=await profMap([uid]),u=pm[uid]||{username:"?"};
  sheet(`${hd("Bloquear")}<p style="margin:0">¿Bloquear a <b>@${esc(u.username)}</b>? No podrá ver tus publicaciones ni escribirte, y tú no verás las suyas. Dejarán de seguirse.</p><button class="btn" data-bok="${uid}">Bloquear</button><button class="btn ghost" data-x="1">Cancelar</button>`)}
async function doBlock(uid){const{error}=await sb.rpc("block_user",{p_user:uid});if(error)return T(ERR(error));closeSheet();cache={};pc={};T("Usuario bloqueado");if(curProf===uid)return profView(uid);hideAuthor(uid)}
async function blockedSheet(){const{data}=await sb.from("blocks").select("blocked").eq("blocker",me.id),pm=await profMap((data||[]).map(x=>x.blocked));
  sheet(`${hd("Usuarios bloqueados")}${(data||[]).map(x=>{const u=pm[x.blocked]||{display_name:"Usuario",username:"?"};return `<div class="srow"><span><b>${esc(u.display_name)}</b> <span class="u">@${esc(u.username)}</span></span><button class="btn ghost" data-ub="${x.blocked}">Desbloquear</button></div>`}).join("")||'<p class="u">No bloqueaste a nadie.</p>'}`)}
async function unblock(uid){const{error}=await sb.from("blocks").delete().match({blocker:me.id,blocked:uid});if(error)return T(ERR(error));cache={};pc={};T("Usuario desbloqueado");if($("#sh"))blockedSheet();else profView(uid)}
function rulesSheet(){sheet(`${hd("Normas de la comunidad")}<div class="rules"><p><b>Respeto</b>No se permite el acoso, el hostigamiento, los insultos dirigidos ni la discriminación.</p><p><b>Sin amenazas ni violencia</b>Está prohibido amenazar a alguien o incitar a hacerle daño.</p><p><b>Sin estafas</b>No engañes para conseguir dinero, tickets o datos: falsos sorteos, suplantación de identidad, enlaces engañosos o pedir contraseñas.</p><p><b>Sin contenido ilegal</b>Nada que sea ilegal en Argentina. Nunca contenido sexual con menores, y tampoco venta de drogas, armas o datos robados.</p><p><b>Privacidad</b>No publiques datos personales ni fotos íntimas de otras personas sin su permiso. La edad mínima para usar tika es 16 años.</p><p><b>Qué pasa si no se cumplen</b>Podemos eliminar el contenido, suspender la cuenta o cerrarla. En casos graves podemos avisar a las autoridades.</p><p><b>Cómo denunciar</b>Toca los tres puntitos de una publicación o de un perfil, o la palabra Denunciar en un comentario. Si crees que te equivocaron, escribe a soporte.</p></div>`)}
function supportSheet(){sheet(`${hd("Ayuda y soporte")}<p class="u" style="margin:0">Cuéntanos un problema, una duda o una apelación. Lo leemos y te respondemos por correo.</p><textarea id="sp" maxlength="1000" placeholder="Escribe tu mensaje"></textarea><p class="er" id="er"></p><button class="btn" id="spsend">Enviar</button>${SUPPORT_EMAIL?`<small class="u">También puedes escribir a <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></small>`:""}`)}
async function sendSupport(){const body=$("#sp").value.trim();if(body.length<5)return er("Escribe un poco más.");const b=$("#spsend");b.disabled=true;
  const{data:{session}}=await sb.auth.getSession(),{error}=await sb.from("support_requests").insert({user_id:me.id,contact_email:session&&session.user.email,body});
  if(error){b.disabled=false;return er(ERR(error))}closeSheet();T("Mensaje enviado. ¡Gracias!")}
async function modSheet(){const{data,error}=await sb.rpc("mod_reports");if(error)return T(ERR(error));const L=data||[],url=await signed(L.map(r=>r.r_thumb).filter(Boolean));
  sheet(`${hd("Moderación")}${L.map(r=>{rmap[r.r_id]=r;const t=r.r_thumb&&url(r.r_thumb),u=r.r_type==="user";return `<div class="mcard"><span><b style="display:inline">${TL[r.r_type]} · ${RL[r.r_reason]||esc(r.r_reason)}</b> <small class="u">${r.r_count} denuncia(s) · ${rel(r.r_at)}</small></span>${r.r_details?`<span class="u">“${esc(r.r_details)}”</span>`:""}<span>${esc(r.r_snapshot)}</span>${t?`<img class="ph" style="max-height:200px" src="${t}" alt="">`:""}<div class="mb2">${u?"":`<button class="btn" data-mr="${r.r_id}" data-ma="remove">Eliminar</button>`}<button class="btn" data-mr="${r.r_id}" data-ma="${u?"suspend":"remove_suspend"}">${u?"Suspender":"Eliminar y suspender"}</button><button class="btn ghost" data-mr="${r.r_id}" data-ma="dismiss">Descartar</button></div></div>`}).join("")||'<p class="u">No hay denuncias abiertas.</p>'}`,1)}
async function modDo(id,a){const r=rmap[id]||{};if(a!=="dismiss"&&!confirm(a==="suspend"?"¿Suspender a este usuario?":a==="remove"?"¿Eliminar este contenido?":"¿Eliminar el contenido y suspender a su autor?"))return;
  const{error}=await sb.rpc("mod_action",{p_report:id,p_action:a});if(error)return T(ERR(error));
  if((a==="remove"||a==="remove_suspend")&&(r.r_media||r.r_thumb))sb.storage.from("media").remove([r.r_media,r.r_thumb].filter(Boolean)).catch(()=>{});
  cache={};pc={};T("Listo");modSheet()}
function deleteSheet(){sheet(`${hd("Eliminar mi cuenta")}<p style="margin:0">Se borrarán para siempre tu perfil, tus publicaciones, comentarios, mensajes, seguidores y los tickets que no hayas usado. No se puede deshacer.</p><input id="dcf" placeholder="Escribe ELIMINAR para confirmar" autocapitalize="characters" autocomplete="off"><p class="er" id="er"></p><button class="btn" id="dacc">Eliminar definitivamente</button><button class="btn ghost" data-x="1">Cancelar</button>`)}
async function wipe(bk){try{for(let i=0;i<5;i++){const{data}=await sb.storage.from(bk).list(me.id,{limit:1000}),ps=(data||[]).map(x=>`${me.id}/${x.name}`);if(!ps.length)break;await sb.storage.from(bk).remove(ps)}}catch(e){}}
async function delAccount(){if($("#dcf").value.trim().toUpperCase()!=="ELIMINAR")return er("Escribe ELIMINAR para confirmar.");const b=$("#dacc");b.disabled=true;er("Eliminando…",1);
  try{for(const bk of["media","chat","avatars"])await wipe(bk);const{error}=await sb.rpc("delete_my_account");if(error)throw error;closeSheet();cache={};pc={};await sb.auth.signOut();T("Tu cuenta fue eliminada")}catch(e){er(ERR(e));b.disabled=false}}

/* ---------- Social: scroll infinito, actualizar, sugerencias, editar, compartir ---------- */
function pager(host,f,first,render,after){pgo&&pgo.disconnect();pgo=null;if(!host||!first||first.length<PAGE)return;
  let before=first[first.length-1].created_at,busy=false;const sn=document.createElement("div");sn.className="more";host.appendChild(sn);
  const ob=new IntersectionObserver(async es=>{if(busy||!es[0].isIntersecting)return;busy=true;
    const l=await fetchPosts(q=>f(q).lt("created_at",before));
    if(!l||!document.body.contains(sn)){busy=false;return}
    sn.insertAdjacentHTML("beforebegin",render(nm(l)));if(after)after();
    if(l.length<PAGE){ob.disconnect();sn.remove();return}
    before=l[l.length-1].created_at;busy=false},{rootMargin:"400px"});
  pgo=ob;ob.observe(sn)}
let py=0,pa=false;
function ptr(t){let p=$("#ptr");if(!p){p=document.createElement("div");p.id="ptr";document.body.appendChild(p)}p.textContent=t;p.style.display=t?"block":"none"}
document.addEventListener("touchstart",e=>{const m=$("#mn");pa=!!me&&!$("#sh")&&tab<2&&!!m&&m.scrollTop===0&&!m.querySelector(".pfh")&&!e.target.closest("video[controls],input,textarea,.sgl,.car,.lb");py=e.touches[0].clientY},{passive:true});
document.addEventListener("touchmove",e=>{if(!pa)return;const t=e.touches[0],dy=t.clientY-py;if(dy<12||Math.abs(t.clientX-tx)>dy)return;ptr(dy>90?"Suelta para actualizar":"Desliza para actualizar")},{passive:true});
document.addEventListener("touchend",async e=>{if(!pa)return;pa=false;const t=e.changedTouches[0],dy=t.clientY-py;if(dy>90&&Math.abs(t.clientX-tx)<dy){ptr("Actualizando…");cache={};pc={};await show(tab)}ptr("")});
const noSg=()=>{try{return JSON.parse(localStorage.getItem("tika_nosg")||"[]")}catch(e){return[]}};
async function sugg(){const{data}=await sb.rpc("suggested_users");if(!data||!data.length||!$("#sg")||tab!==0)return;
  const ids=data.map(x=>x.s_id),{data:ps}=await sb.from("profiles").select("id,username,display_name,avatar_path,is_private").in("id",ids),pm=Object.fromEntries((ps||[]).map(x=>[x.id,x])),L=ids.filter(i=>!noSg().includes(i)).map(i=>pm[i]).filter(Boolean);
  if(!L.length||!$("#sg")||tab!==0)return;
  $("#sg").innerHTML=`<h3 class="ng">Sugerencias para seguir</h3><div class="sgl">${L.map(u=>`<div class="sgc" style="position:relative"><button data-nosg="${u.id}" aria-label="No me interesa" style="position:absolute;top:4px;right:6px;z-index:1">✕</button><button class="wb" data-u="${u.id}" style="flex-direction:column">${ava(u,1)}<b>${esc(u.display_name)}</b><small class="u">@${esc(u.username)}</small></button><button class="btn" data-f="${u.id}" data-pv="${u.is_private?1:0}" data-st="">${u.is_private?"Solicitar":"Seguir"}</button></div>`).join("")}</div>`}
async function openPost(id){const l=await fetchPosts(q=>q.eq("id",id));if(!l||!l.length){T("No se encontró la publicación o no puedes verla");return}if(l[0].kind==="video")return openReel(l[0]);if($("#sh #ml")){const o=document.createElement("div");o.style.cssText="position:absolute;inset:0;z-index:20;overflow:auto;background:var(--bg,#000)";o.innerHTML=`<button class="btn ghost">← Volver al chat</button>${card(l[0])}`;o.firstChild.onclick=e=>{e.stopPropagation();o.remove()};$("#sh .panel").appendChild(o);return}
  sheet(`${hd("Publicación")}${card(l[0])}`)}
async function openHash(){const h=location.hash,mp=/^#p=([0-9a-f-]{36})$/i.exec(h),mu=/^#u=([A-Za-z0-9._-]{3,20})$/.exec(h);if(!mp&&!mu)return;history.replaceState(null,"",location.pathname+location.search);if(mp)return openPost(mp[1]);const{data}=await sb.from("profiles").select("id").ilike("username",mu[1].replace(/[_%]/g,"\\$&")).maybeSingle();if(data)profView(data.id);else T("No se encontró ese perfil")}
async function shareProfile(){const url=redir()+"#u="+me.username;
  try{if(navigator.share){await navigator.share({title:"tika",text:"Mira mi perfil en tika: @"+me.username,url});return}await navigator.clipboard.writeText(url);T("Enlace copiado")}
  catch(e){if(e&&e.name==="AbortError")return;prompt("Copia este enlace:",url)}}
async function sharePost(pid){const url=redir()+"#p="+pid;
  try{if(navigator.share){await navigator.share({title:"tika",text:"Mira esta publicación en tika",url});return}await navigator.clipboard.writeText(url);closeSheet();T("Enlace copiado")}
  catch(e){if(e&&e.name==="AbortError")return;closeSheet();prompt("Copia este enlace:",url)}}
function editPostSheet(pid){const p=pmap[pid];if(!p||p.author!==me.id)return;
  sheet(`${hd("Editar texto")}<textarea id="edt" maxlength="500" placeholder="Escribe algo">${esc(p.body)}</textarea><p class="er" id="er"></p><button class="btn" id="edsave" data-p="${pid}">Guardar</button>`)}
async function savePostEdit(pid){const p=pmap[pid]||{},body=$("#edt").value.trim();if(!body&&p.kind==="post"&&!p.media_path)return er("El texto no puede quedar vacío.");
  const b=$("#edsave");b.disabled=true;const{error}=await sb.from("posts").update({body}).eq("id",pid);if(error){b.disabled=false;return er(ERR(error))}
  closeSheet();cache={};pc={};T("Publicación editada");show(tab)}

/* ---------- Lanzamiento: legales, silenciar, modo de tickets, instalable, sin conexión ---------- */
const GOOGLE_LOGIN=false,TURNSTILE_KEY="",TERMS_V="1.2-2026-11",LEGAL={"terms": {"t": "Términos y condiciones", "v": "Versión 1.1 · 8 de noviembre de 2026 · Borrador pendiente de revisión legal", "s": [["1. Quiénes somos y qué aceptas", "tika es una red social para publicar fotos, textos y videos cortos, y para comunicarte con otras personas. Es operada por el titular que se identifica en la sección 14, al final de este documento (en adelante, “tika” o “nosotros”). Al crear una cuenta o usar tika aceptas estos Términos y la Política de Privacidad. Si no estás de acuerdo, no uses la aplicación."], ["2. Quién puede usar tika", "Debes tener al menos 16 años. Cada persona puede tener una sola cuenta, con datos veraces. Eres responsable de mantener tu contraseña en secreto y de lo que ocurra en tu cuenta. Avísanos si crees que alguien entró sin tu permiso."], ["3. Tu contenido", "Lo que publicas es tuyo. Nos das una licencia limitada, gratuita y no exclusiva para alojar, mostrar y distribuir tu contenido dentro de tika, solo para que el servicio funcione. Esa licencia termina cuando borras el contenido o tu cuenta, salvo copias técnicas temporales que se eliminan en un plazo razonable. Declaras que tienes derecho a publicar lo que subes y que no infringe derechos de otras personas (autoría, imagen, intimidad)."], ["4. Qué no está permitido", "Está prohibido:\n• acosar, hostigar o discriminar;\n• amenazar o incitar a la violencia;\n• estafar o engañar para obtener dinero, tickets, datos o contraseñas;\n• publicar contenido ilegal;\n• publicar contenido sexual explícito o pensado para personas adultas;\n• mostrar violencia gráfica o gore;\n• cualquier contenido que sexualice o ponga en riesgo a menores;\n• compartir datos personales o imágenes íntimas de otras personas sin su permiso;\n• suplantar identidades o enviar spam;\n• usar sistemas automáticos para extraer datos o intentar vulnerar la seguridad del servicio.\nLas Normas de la comunidad forman parte de estos Términos."], ["5. Denuncias, moderación y sanciones", "Puedes denunciar publicaciones, comentarios y perfiles, y bloquear o silenciar a otras personas. Revisamos las denuncias y podemos eliminar contenido, limitar funciones, suspender o cerrar cuentas cuando se incumplan estas reglas, con o sin aviso previo si el caso es grave. No tenemos obligación de revisar todo el contenido antes de que se publique. Si crees que nos equivocamos, escríbenos desde Ayuda y soporte. En casos graves podemos informar a las autoridades y colaborar con requerimientos legales."], ["6. Mensajes privados", "Los mensajes son entre las personas que participan. No los revisamos de forma rutinaria, pero pueden ser denunciados por quien los recibe, y podremos acceder a ellos si la ley lo exige o para proteger la seguridad de las personas."], ["7. Tickets y donaciones", "Los tickets son una función para apoyar a otras personas. Por ahora no se pueden comprar ni donar: esa función se habilitará más adelante. Antes de que esté disponible te informaremos los precios, impuestos, comisiones, medios de pago y política de reembolsos, y te pediremos aceptar las condiciones específicas."], ["8. Propiedad intelectual de tika", "El nombre, el diseño, el código y los elementos de tika pertenecen al titular de tika (sección 14) o a sus licenciantes. No puedes copiarlos ni usarlos sin permiso, salvo lo necesario para usar la aplicación."], ["9. Disponibilidad y cambios del servicio", "Trabajamos para que tika funcione bien, pero puede tener interrupciones, errores o cambios. Podemos modificar, suspender o discontinuar funciones. Durante las etapas de prueba, el servicio se ofrece tal como está."], ["10. Responsabilidad", "En la medida que lo permita la ley, tika no se responsabiliza por el contenido publicado por las personas usuarias ni por daños indirectos derivados del uso del servicio. Nada de esto limita los derechos irrenunciables que te correspondan como consumidor o consumidora según la ley argentina."], ["11. Eliminar tu cuenta", "Puedes eliminar tu cuenta cuando quieras desde Ajustes > Eliminar mi cuenta, o escribiéndonos. Se borrarán tu perfil, publicaciones, comentarios, mensajes, seguidores y saldo de tickets sin usar, según se explica en la Política de Privacidad. Podemos conservar los registros que la ley exija o que sean necesarios para resolver denuncias o disputas."], ["12. Cambios en estos términos", "Podemos actualizar estos Términos. Si el cambio es importante, te lo avisaremos en la aplicación y te pediremos aceptar la nueva versión. Si sigues usando tika después de un aviso razonable, se entenderá que aceptas los cambios."], ["13. Ley aplicable y contacto", "Estos Términos se rigen por las leyes de la República Argentina. Para cualquier controversia son competentes los tribunales ordinarios de Buenos Aires, Argentina, sin perjuicio de la jurisdicción que la ley otorgue a los consumidores. Contacto: tika.oficial.mv@gmail.com, o Ajustes > Ayuda y soporte."], ["14. Datos del titular", "Titular de tika: Octavio Morales.\nDomicilio: Buenos Aires, Argentina.\nCorreo de contacto: tika.oficial.mv@gmail.com"]]}, "privacy": {"t": "Política de privacidad", "v": "Versión 1.2 · 9 de noviembre de 2026 · Borrador pendiente de revisión legal", "s": [["1. Quién es responsable", "El responsable del tratamiento de tus datos personales es el titular que se identifica en la sección 16, al final de este documento. Contacto: tika.oficial.mv@gmail.com. Esta política se rige por la Ley 25.326 de Protección de los Datos Personales de la República Argentina."], ["2. Qué datos recopilamos", "• Cuenta: correo electrónico y contraseña (la contraseña la guarda cifrada el proveedor de autenticación; nosotros no podemos verla).\n• Perfil: nombre, nombre de usuario, biografía, foto y tus preferencias de la app.\n• Fecha de nacimiento: solo para comprobar la edad mínima de 16 años; nadie más la ve.\n• Contenido: publicaciones, fotos, videos, comentarios, respuestas, mensajes (incluidos audios y stickers), reacciones y guardados.\n• Actividad en la app: qué publicaciones y videos ves y durante cuánto tiempo, tus me gusta y no me gusta, reposts y guardados, y los hashtags y cuentas que más te interesan. La usamos para recomendarte contenido (ver sección 4).\n• Relaciones y seguridad: a quién sigues, bloqueos, silencios y denuncias que envías o recibes.\n• Ajustes: tus opciones de privacidad (cuenta privada, quién puede escribirte, tickets anónimos, mostrar seguidores o seguidos, mostrar respuestas como publicaciones), el idioma y el tema.\n• Mensajes ocultos: cuáles mensajes eliminaste solo para ti, para no volver a mostrártelos.\n• Tickets: tu saldo y las donaciones que haces o recibes (por ahora solo en modo de prueba, sin dinero real).\n• Soporte: los mensajes que nos escribes.\n• Aceptación: la versión y la fecha en que aceptaste estos documentos.\n• Datos técnicos básicos (como dirección IP, tipo de dispositivo y registros de errores) que generan los servicios que usamos para funcionar y protegernos."], ["3. Para qué los usamos", "Para crear y mantener tu cuenta, mostrar tu contenido según tu configuración de privacidad, permitir mensajes, seguidores y notificaciones, recomendarte contenido y hashtags, prevenir abuso, spam y fraude (por ejemplo con filtros automáticos de palabras prohibidas y límites de velocidad), atender denuncias y soporte, mostrar la app en el idioma que elijas, cumplir obligaciones legales y mejorar el servicio. No vendemos tus datos personales y por ahora no mostramos publicidad personalizada."], ["4. Recomendaciones personalizadas", "La pestaña Para ti y la pestaña Videos ordenan el contenido combinando qué tan nuevo y popular es con tus intereses, que el sistema calcula a partir de lo que ves, cuánto tiempo lo ves y tus me gusta, no me gusta, reposts y guardados. Es un proceso automatizado: no produce efectos legales sobre ti y no lo usamos para publicidad. La pestaña Siguiendo ordena por fecha y muestra primero a las personas que sigues. Esta información de actividad no es visible para otras personas. Puedes borrar lo que el sistema aprendió desde Ajustes > Reiniciar mis recomendaciones, y también puedes pedirnos por correo que dejemos de usar tu actividad para recomendar."], ["5. Tu consentimiento", "Al crear la cuenta y aceptar estos documentos, nos das tu consentimiento libre, expreso e informado para tratar tus datos con estas finalidades. Puedes retirarlo eliminando tu cuenta."], ["6. Quién puede ver tu contenido", "Tu nombre, nombre de usuario, foto y biografía son visibles para las personas usuarias. Tus publicaciones, videos, reposts y las respuestas que publiques como publicación son visibles para todas ellas, salvo que tu cuenta sea privada: en ese caso solo las ven los seguidores que aceptaste. Los hashtags que escribas permiten que otras personas encuentren tu contenido en las páginas de hashtags y en las tendencias. Tus comentarios los ven quienes pueden ver la publicación comentada y, si activas \"Mostrar mis respuestas como publicaciones\", también aparecen en tu perfil. Puedes ocultar tu lista de seguidores y de seguidos en Ajustes; la cantidad de cada una siempre es visible. Si donas un ticket puedes hacerlo de forma anónima. Tus guardados y tu actividad son solo tuyos."], ["7. Mensajes privados", "Los mensajes privados (texto, fotos, audios y stickers) los ven solo quienes participan y los archivos se guardan en almacenamiento privado. No están cifrados de extremo a extremo: no los leemos de forma rutinaria, pero podríamos revisarlos si alguien los denuncia, para investigar abusos graves o si una autoridad competente lo exige. Si eliminas un mensaje para las dos personas, se borra su contenido y queda el aviso \"Mensaje eliminado\"; si lo eliminas solo para ti, la otra persona lo sigue viendo. Quien recibe un mensaje puede copiarlo o hacer una captura. Puedes limitar quién puede escribirte desde Ajustes."], ["8. Con quién compartimos datos", "Usamos proveedores que procesan datos por nuestra cuenta: Supabase (base de datos, autenticación, envío de correos y almacenamiento de archivos), Cloudflare (alojamiento de la aplicación web y, cuando está activa, la verificación anti-bots Turnstile) y jsDelivr (red que entrega una librería de la aplicación y puede ver tu dirección IP). Si descargas tika desde Google Play, Google trata datos según sus propias políticas. Más adelante podremos usar un proveedor de correo propio, el ingreso con Google y, para pagos, un procesador como Mercado Pago, y actualizaremos esta política antes de hacerlo. Las personas de nuestro equipo con funciones de moderación pueden ver el contenido denunciado y los datos necesarios para resolver la denuncia. También podemos compartir información con autoridades cuando una ley o una orden judicial lo exija, o para proteger la seguridad de las personas. Si tika cambiara de titular, tus datos podrían transferirse al nuevo titular, que deberá respetar esta política."], ["9. Transferencias internacionales", "Algunos de nuestros proveedores pueden almacenar o procesar datos en servidores fuera de la Argentina (la base de datos está en la región us-west-2, en el oeste de Estados Unidos, y Cloudflare entrega la aplicación desde una red de servidores en distintos países). Exigimos medidas de seguridad adecuadas a esos proveedores."], ["10. Cuánto tiempo conservamos tus datos", "Mientras tu cuenta esté activa. Si la eliminas, borramos tu perfil, contenido, mensajes, archivos, actividad y datos de recomendaciones. La eliminación se hace al momento desde la aplicación o desde la página de eliminación de cuenta de nuestro sitio. Tu actividad de recomendaciones también se borra cuando usas \"Reiniciar mis recomendaciones\". Podemos conservar por el tiempo necesario los registros que exija la ley y los de denuncias y moderación necesarios para proteger a otras personas o resolver disputas. Los mensajes de soporte se conservan mientras sean necesarios para atender tu consulta. Las copias de seguridad que pueda hacer el proveedor de infraestructura se eliminan según los plazos de ese proveedor."], ["11. Seguridad", "Usamos conexiones cifradas, reglas de acceso a nivel de datos para que cada persona solo acceda a lo que le corresponde, almacenamiento privado para fotos, videos y audios, y medidas contra abuso y bots. Ningún sistema es infalible: si ocurriera un incidente que te afecte, te lo informaremos como corresponda."], ["12. Tus derechos", "Tienes derecho a acceder, rectificar, actualizar y suprimir tus datos personales, a oponerte al uso de tu actividad para recomendaciones y a pedirnos una copia de tus datos. Puedes editar tu perfil y eliminar tu cuenta desde la aplicación, o escribirnos a tika.oficial.mv@gmail.com. Responderemos en los plazos legales. El acceso es gratuito a intervalos no inferiores a seis meses, salvo que acredites un interés legítimo (artículo 14 de la Ley 25.326). La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos de quienes resulten afectados en sus derechos por el incumplimiento de las normas de protección de datos personales."], ["13. Menores", "tika es solo para personas de 16 años o más. Para comprobarlo usamos la fecha de nacimiento que declaras; no pedimos documentos. Si detectamos que una cuenta pertenece a una persona menor, podemos eliminarla."], ["14. Almacenamiento en tu dispositivo", "Guardamos en tu dispositivo la sesión, el tema, el idioma y otras preferencias básicas para que no tengas que configurarlos cada vez, y archivos de la aplicación para que cargue más rápido y abra sin conexión. Si el captcha está activo, su proveedor puede usar almacenamiento propio para distinguir personas de bots. No usamos cookies publicitarias ni rastreadores de publicidad de terceros."], ["15. Cambios y contacto", "Si cambiamos esta política de forma importante, te lo avisaremos y te pediremos aceptar la nueva versión. Dudas: tika.oficial.mv@gmail.com."], ["16. Datos del responsable", "Responsable del tratamiento de datos: Octavio Morales.\nDomicilio: Buenos Aires, Argentina.\nCorreo de contacto: tika.oficial.mv@gmail.com"]]}};
let TICKETS="soon",muted=new Set(),ipe=null;
const nm=l=>l&&l.filter(p=>!muted.has(p.author)),soon=()=>soonSheet(),skel=n=>n===1?'<div class="empty">Cargando…</div>':'<div class="skl"></div>'.repeat(3);
async function loadCfg(){try{const[c,mu]=await Promise.all([sb.from("app_config").select("value").eq("key","tickets_mode").maybeSingle(),sb.from("mutes").select("muted").eq("muter",me.id)]);TICKETS=(c.data&&c.data.value)||"soon";muted=new Set((mu.data||[]).map(x=>x.muted))}catch(e){}}
async function hasConsent(){const{data,error}=await sb.from("consents").select("version").eq("user_id",me.id).eq("version",TERMS_V).maybeSingle();return error?true:!!data}
function consentView(){$("#app").innerHTML=`<div class="auth"><h1>tika</h1><b>Antes de continuar</b><p class="u" style="margin:0">Para usar tika necesitas aceptar los términos y la política de privacidad. Puedes leerlos antes de decidir. Al aceptar confirmas que tienes 16 años o más.</p><button class="btn ghost" data-set="terms">Leer términos y condiciones</button><button class="btn ghost" data-set="privacy">Leer política de privacidad</button><button class="btn ghost" data-set="rules">Leer normas de la comunidad</button><p class="er" id="er"></p><button class="btn" id="acc">Acepto</button><button class="btn ghost" id="noacc">No acepto</button></div>`}
async function acceptTerms(){const b=$("#acc");b.disabled=true;const{error}=await sb.from("consents").insert({user_id:me.id,version:TERMS_V});if(error&&error.code!=="23505"){b.disabled=false;return er(ERR(error))}route()}
function legalSheet(k){const L=LEGAL[k];sheet(`${hd(L.t)}<div class="rules"><p class="u">${esc(L.v)}</p>${L.s.map(([h,t])=>`<p><b>${esc(h)}</b>${esc(t)}</p>`).join("")}</div>`)}
async function muteUser(uid){const{error}=await sb.from("mutes").insert({muter:me.id,muted:uid});if(error&&error.code!=="23505")return T(ERR(error));muted.add(uid);closeSheet();cache={};pc={};T("Usuario silenciado. Ya no verás sus publicaciones ni comentarios.");if(curProf===uid)return profView(uid);hideAuthor(uid)}
async function mutedSheet(){const{data}=await sb.from("mutes").select("muted").eq("muter",me.id),pm=await profMap((data||[]).map(x=>x.muted));
  sheet(`${hd("Usuarios silenciados")}${(data||[]).map(x=>{const u=pm[x.muted]||{display_name:"Usuario",username:"?"};return `<div class="srow"><span><b>${esc(u.display_name)}</b> <span class="u">@${esc(u.username)}</span></span><button class="btn ghost" data-um="${x.muted}">Dejar de silenciar</button></div>`}).join("")||'<p class="u">No silenciaste a nadie.</p>'}`)}
async function unmute(uid,fromList){const{error}=await sb.from("mutes").delete().match({muter:me.id,muted:uid});if(error)return T(ERR(error));muted.delete(uid);cache={};pc={};T("Listo, ya no está silenciado");if(fromList)return mutedSheet();closeSheet();if(curProf===uid)return profView(uid);show(tab)}
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true,iosWeb=()=>/iphone|ipad|ipod/i.test(navigator.userAgent),canInstall=()=>!standalone()&&(!!ipe||iosWeb());
async function installSheet(){if(ipe){const e=ipe;ipe=null;closeSheet();e.prompt();return}sheet(`${hd("Instalar la app")}<p style="margin:0">En iPhone: toca el botón Compartir del navegador y elige <b>Agregar a inicio</b>.</p>`)}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ipe=e});addEventListener("appinstalled",()=>{ipe=null});
if(!NATIVE&&"serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
function offBar(){let b=$("#off");if(!b){b=document.createElement("div");b.id="off";b.textContent="Sin conexión. Algunas cosas no cargarán.";document.body.appendChild(b)}b.style.display=navigator.onLine?"none":"block"}
addEventListener("online",()=>{offBar();if(me&&!$("#sh")&&!$("#ml"))show(tab)});addEventListener("offline",offBar);offBar();

let capTok="",capId=null;
function initCaptcha(){if(!TURNSTILE_KEY||!$("#cf"))return;
  const go=()=>{capTok="";capId=turnstile.render("#cf",{sitekey:TURNSTILE_KEY,callback:t=>{capTok=t},"expired-callback":()=>{capTok=""}})};
  if(window.turnstile)return go();
  if(!document.getElementById("tsjs")){const e=document.createElement("script");e.id="tsjs";e.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";e.async=true;e.onload=go;document.head.appendChild(e)}else setTimeout(initCaptcha,300)}
const capOpt=()=>TURNSTILE_KEY?{captchaToken:capTok}:{},capReset=()=>{capTok="";try{if(window.turnstile&&capId!==null)turnstile.reset(capId)}catch(e){}};
document.addEventListener("load",e=>{const i=e.target;if(i&&i.tagName==="IMG"){const m=i.closest(".ml");if(m)m.scrollTop=1e9}},true);

function fatalView(msg){$("#app").innerHTML=`<div class="auth"><h1>tika</h1><b>No se pudo abrir tu cuenta</b><p class="u" style="margin:0">${esc(msg||"Error desconocido")}</p><button class="btn" id="rty">Reintentar</button><button class="btn ghost" id="lo">Cerrar sesión</button></div>`}

/* ---------- Deslizar entre páginas y pestañas ---------- */
function slide(el,d){if(!el||!d)return;el.style.animation="none";void el.offsetWidth;el.style.animation=`${d>0?"sr":"sl"} .18s cubic-bezier(.2,.8,.2,1)`}
function swipe(d){if($("#sh"))return;
  if(curProf&&$("#opl")){const n=optab+d;if(n>=0&&n<=2)setOp(n);return}
  if(tab===2){if(!$("#pl"))return;if(d<0&&ptab===0)return show(1);const n=ptab+d;if(n>=0&&n<=3)setPt(n);return}
  if(tab===0&&d>0)return show(1);if(tab===1){if(d<0)return show(0);ptab=0;return show(2)}}
let tx=0,ty=0,sw=false;
document.addEventListener("touchstart",e=>{const t=e.touches[0];tx=t.clientX;ty=t.clientY;sw=!!me&&!$("#sh")&&!e.target.closest("video[controls],input,textarea,.sgl,.car,.lb")},{passive:true});
document.addEventListener("touchmove",e=>{if(!sw)return;const t=e.touches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){sw=false;swipe(dx<0?1:-1)}},{passive:true});

/* ---------- v16: hashtags, Para ti, respuestas, listas, chat, tickets ---------- */
let htab=0,curProf=null,tgS=null,keep={},RPp=null;

/* Pestañas rápidas: al salir de Inicio o Videos se guarda la pantalla entera y se devuelve al instante */
function stash(t){const m=$("#mn");if(!m||(t!==0&&t!==1)||!me||!m.querySelector(".post,.vid"))return false;
  if(keep[t]&&keep[t].pg)keep[t].pg.disconnect();
  m.querySelectorAll("video").forEach(v=>v.pause());const top=m.scrollTop,fr=document.createDocumentFragment();while(m.firstChild)fr.appendChild(m.firstChild);
  keep[t]={fr,top,ref:cache,at:Date.now(),own:me.id,h:htab,pg:pgo};pgo=null;return true}
function takeKeep(n){const k=keep[n];if(!k)return null;delete keep[n];
  const ok=me&&k.own===me.id&&k.ref===cache&&Date.now()-k.at<600000&&(n!==0||k.h===htab);if(!ok){k.pg&&k.pg.disconnect();return null}return k}
/* Los videos se piden en segundo plano mientras estás en Inicio */
function prefetchReels(){if(!me||RPp||(keep[1]&&keep[1].ref===cache))return;const own=me.id;
  RPp=(async()=>{const st={seed:Math.random().toString(36).slice(2,8),off:0,end:false},l=await fypPage(st,"video");
    if(!l||!l.length)return null;l.slice(0,4).forEach(p=>{if(p.thumb){const i=new Image();i.src=p.thumb}});return{st,l,t:Date.now(),own}})().catch(()=>null)}
async function takeReels(){const p=RPp;RPp=null;if(!p)return null;const r=await p;return r&&me&&r.own===me.id&&Date.now()-r.t<300000?r:null}


/* Respuestas como publicación: la publicación original va debajo */
async function quotedMap(rows){const ids=[...new Set(rows.map(p=>p.reply_to).filter(Boolean))];if(!ids.length)return{};
  const{data}=await sb.from("posts").select("id,author,kind,body,thumb_path,created_at").in("id",ids),L=data||[];
  const[pm,url]=await Promise.all([profMap(L.map(x=>x.author)),signed(L.map(x=>x.thumb_path).filter(Boolean))]);
  return Object.fromEntries(L.map(x=>[x.id,{...x,profiles:pm[x.author]||{},thumb:url(x.thumb_path)}]))}
const qbox=p=>{if(!p.reply_to)return"";const q=p.rq;if(!q)return'<div class="qt gone">Publicación no disponible</div>';const u=q.profiles||{};
  return `<button class="qt" data-op="${q.id}"><small class="u">En respuesta a @${esc(u.username)}</small><b>${esc(u.display_name)}</b>${q.body?`<span>${esc(q.body)}</span>`:""}${q.thumb?`<img src="${q.thumb}" alt="">`:""}</button>`};
function repCard(p){const u=p.profiles||{};return `<article class="post"><div class="who"><button class="wb" data-u="${p.author}">${ava(u)}<b>${esc(u.display_name)}</b><span class="u">@${esc(u.username)}</span></button><small>${rel(p.created_at)}</small></div><p>${esc(p.body)}</p>${qbox(p)}</article>`}
async function repliesAsPosts(uid){const{data}=await sb.from("comments").select("id,post_id,author,body,created_at").eq("author",uid).order("created_at",{ascending:false}).limit(30),L=data||[];if(!L.length)return[];
  const ps=await fetchPosts(q=>q.in("id",[...new Set(L.map(c=>c.post_id))]));if(!ps)return[];const pm=Object.fromEntries(ps.map(p=>[p.id,p])),pr=await profMap([uid]);
  return L.filter(c=>pm[c.post_id]&&!muted.has(pm[c.post_id].author)).map(c=>({id:"c"+c.id,isRep:1,author:uid,body:c.body,created_at:c.created_at,profiles:pr[uid]||{},rq:pm[c.post_id],reply_to:c.post_id,c:{}}))}
const mergeRep=(a,b)=>[...a,...b].sort((x,y)=>new Date(y.created_at)-new Date(x.created_at));
async function replyAsPost(pid){const v=$("#ci").value.trim();if(!v)return er("Escribe tu respuesta arriba.");const b=$("#cs2");if(b)b.disabled=true;
  const{error}=await sb.from("posts").insert({author:me.id,kind:"post",body:v,reply_to:pid});if(error){if(b)b.disabled=false;return er(ERR(error))}
  closeSheet();cache={};pc={};T("Publicado como publicación");if(tab===2)return show(2);htab=1;show(0)}

/* Para ti: el servidor ordena según lo que miras y te gusta */
async function byIds(ids){if(!ids.length)return[];const l=await fetchPosts(q=>q.in("id",ids));if(!l)return null;const ix=Object.fromEntries(ids.map((x,i)=>[x,i]));return l.sort((a,b)=>ix[a.id]-ix[b.id])}
async function fypPage(st,kind){const out=[];let tries=0;
  while(!out.length&&!st.end&&tries++<3){const{data,error}=await sb.rpc("for_you",{p_seed:st.seed,p_offset:st.off,p_limit:PAGE,p_kind:kind});
    if(error){lastErr=ERR(error);return null}const ids=data||[];st.off+=ids.length;if(ids.length<PAGE)st.end=true;if(!ids.length)break;
    const l=await byIds(ids);if(!l)return null;out.push(...nm(l))}
  return out}
function fypMore(host,st,kind,render,after){pgo&&pgo.disconnect();pgo=null;if(!host||st.end)return;const sn=document.createElement("div");sn.className="more";host.appendChild(sn);let busy=false;
  const ob=new IntersectionObserver(async es=>{if(busy||!es[0].isIntersecting)return;busy=true;const l=await fypPage(st,kind);if(!document.body.contains(sn)){busy=false;return}
    if(l&&l.length){sn.insertAdjacentHTML("beforebegin",render(l));after&&after()}
    if(st.end||!l){ob.disconnect();sn.remove();return}busy=false},{rootMargin:"400px"});pgo=ob;ob.observe(sn)}
async function trend(){const{data}=await sb.rpc("trending_tags",{p_limit:10}),e=$("#tr");if(!e||tab!==0||!data||!data.length)return;
  e.innerHTML=`<div class="chips">${data.map(x=>`<button class="chip" data-s="#${esc(x.o_tag)}">#${esc(x.o_tag)}</button>`).join("")}</div>`}

/* Cuánto tiempo se ve cada publicación o video (se manda en lotes, solo para recomendar) */
const wm=new Map();let wq={},wo=null;
function watch(root){if(!root||!me)return;
  if(!wo)wo=new IntersectionObserver(es=>es.forEach(e=>{const id=e.target.dataset.pid;if(!id)return;
    if(e.isIntersecting)wm.set(id,Date.now());else{const t=wm.get(id);if(t){wm.delete(id);const ms=Date.now()-t;if(ms>=300)wq[id]=(wq[id]||0)+ms}}}),{threshold:.6});
  root.querySelectorAll("[data-pid]:not([data-w])").forEach(e=>{e.dataset.w="1";wo.observe(e)})}
async function flushViews(){if(!me)return;const now=Date.now();
  for(const[id,t]of[...wm]){const ms=now-t;if(ms>=300)wq[id]=(wq[id]||0)+ms;if(document.querySelector(`[data-pid="${id}"]`))wm.set(id,now);else wm.delete(id)}
  const items=Object.entries(wq).slice(0,40).map(([p,ms])=>({p,ms:Math.min(Math.round(ms),600000)}));if(!items.length)return;wq={};
  try{await sb.rpc("track_views",{p_items:items})}catch(e){}}
function rescan(){wm.clear();document.querySelectorAll("[data-pid][data-w]").forEach(e=>{const r=e.getBoundingClientRect(),h=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);if(r.height>0&&h>=Math.min(r.height,innerHeight)*.6)wm.set(e.dataset.pid,Date.now())})}
setInterval(()=>{if(!document.hidden)flushViews()},10000);
document.addEventListener("visibilitychange",()=>{if(document.hidden){flushViews().then(()=>wm.clear())}else rescan()});
addEventListener("pagehide",()=>flushViews());

/* Página de un hashtag: publicaciones y videos relacionados */
function tagSheet(tag,kind){tag=String(tag||"").toLowerCase().replace(/[^\p{L}\p{N}_]/gu,"");if(!tag)return;kind=kind||"post";tgS={tag,kind,before:null,busy:false};
  sheet(`${hd("#"+esc(tag))}<div class="seg"><button data-tgk="post" class="${kind==="post"?"on":""}">Publicaciones</button><button data-tgk="video" class="${kind==="video"?"on":""}">Videos</button></div><div id="tgl"><div class="empty">Cargando…</div></div>`,1);tagMore(true)}
async function tagMore(first){const s=tgS;if(!s||s.busy)return;s.busy=true;
  const{data,error}=await sb.rpc("posts_by_tag",{p_tag:s.tag,p_kind:s.kind,p_before:s.before,p_limit:PAGE});if(tgS!==s||!$("#tgl"))return;
  if(error){$("#tgl").innerHTML=`<div class="empty"><b>No se pudo cargar</b>${esc(ERR(error))}<br><button class="btn" data-tgm="1">Reintentar</button></div>`;s.busy=false;return}
  const ids=data||[],l=ids.length?await byIds(ids):[];if(tgS!==s||!$("#tgl"))return;
  if(l===null){$("#tgl").innerHTML=errV();s.busy=false;return}
  const box=$("#tgl"),mb=box.querySelector("[data-tgm]");if(mb)mb.remove();if(first)box.innerHTML="";
  if(l.length)s.before=l[l.length-1].created_at;const vis=nm(l);
  if(first&&!ids.length)box.innerHTML=`<div class="empty"><b>${s.kind==="video"?"Todavía no hay videos con este hashtag":"Todavía no hay publicaciones con este hashtag"}</b></div>`;
  else box.insertAdjacentHTML("beforeend",vis.map(card).join("")+(ids.length>=PAGE?'<button class="btn ghost" data-tgm="1">Cargar más</button>':""));
  watch(box);s.busy=false}

/* Listas de seguidores y seguidos (la persona decide si se ven) */
async function followSheet(uid,kind){const{data,error}=await sb.rpc("follow_list",{p_user:uid,p_kind:kind});if(error)return T(ERR(error));
  const ids=(data||[]).map(x=>x.o_id),pm=await profMap(ids),L=ids.map(i=>pm[i]).filter(Boolean),own=uid===me.id;
  sheet(`${hd(kind==="followers"?"Seguidores":"Seguidos")}<div class="seg">${[["followers","Seguidores"],["following","Seguidos"]].map(([k,n])=>`<button data-fl="${k}" data-fu="${uid}" class="${k===kind?"on":""}">${n}</button>`).join("")}</div>${L.map(u=>`<div style="display:flex;align-items:center;gap:8px;padding:8px 12px"><button class="row" data-cu="${u.id}" style="flex:1;min-width:0">${ava(u)}<span><b>${esc(u.username||"")}</b><br><span class="u">${esc(u.display_name)}</span></span></button>${u.id!==me.id?`<button class="btn ghost" data-ch="${u.id}">Mensaje</button>`:""}${own?`<button data-unf="${u.id}" data-k="${kind}" aria-label="Quitar">✕</button>`:""}</div>`).join("")||'<p class="u">Nada por aquí todavía.</p>'}`,1)}
async function unFollow(id,kind,t){if(!t.dataset.ok){t.dataset.ok=1;t.textContent="¿Quitar?";return}
  const f=kind==="followers",{data,error}=await sb.from("follows").delete().match(f?{follower:id,following:me.id}:{follower:me.id,following:id}).select();
  if(error||!data||!data.length)return T(f?"No se pudo. ¿Corriste el SQL del paso 17?":"No se pudo");if(!f)delete fmap[id];cache={};pc={};t.parentElement.remove()}

/* Chat: eliminar un mensaje solo para mí */
async function hiddenSet(ids){if(!ids.length)return new Set();const{data}=await sb.from("message_hides").select("message_id").eq("user_id",me.id).in("message_id",ids);return new Set((data||[]).map(x=>x.message_id))}
async function msgHide(id){closeMm();if(!confirm("¿Eliminar este mensaje solo para ti? La otra persona lo seguirá viendo."))return;
  const{error}=await sb.from("message_hides").insert({user_id:me.id,message_id:id});if(error&&error.code!=="23505")return T(ERR(error));
  if(chat)chat.m=chat.m.filter(x=>x.id!==id);renderChat();if($("#cl"))loadInbox()}

/* Silenciar o bloquear sin salir de donde estás */
function hideAuthor(uid){document.querySelectorAll(`[data-a="${uid}"]`).forEach(e=>e.remove())}

/* Tickets: mientras no estén habilitados */
function soonSheet(){sheet(`${hd("Tickets")}<p style="margin:0"><b>Próximamente podrás donar tickets</b></p><p class="u" style="margin:0">Muy pronto vas a poder apoyar a quien publica con tickets. Todavía no se pueden comprar ni donar.</p><button class="btn" data-tsoon="1">Comprar tickets</button>`)}
async function soonTickets(){const{tiers}=await walletData();
  sheet(`${hd("Comprar tickets")}<p class="u" style="margin:0">Próximamente podrás comprar tickets. Estos son los tipos que habrá:</p>${tiers.map(t=>`<div class="srow"><span><b>${tdot(t.code)}${esc(t.name)}</b></span><button class="btn ghost" disabled>Próximamente</button></div>`).join("")}`)}

/* Recomendaciones */
async function resetRec(){if(!confirm("¿Borrar lo que tika aprendió de lo que ves y te gusta? Tus recomendaciones empezarán de cero."))return;
  const{error}=await sb.rpc("reset_recommendations");if(error)return T(ERR(error));cache={};T("Recomendaciones reiniciadas")}

/* ---------- Eventos ---------- */
document.addEventListener("click",async e=>{const t=e.target.closest("button");if(!t){const v=e.target.closest(".vid video");if(v){if(v.paused)v.play().catch(()=>{});else v.pause()}return}const d=t.dataset;
  if(d.r==="save"&&t.closest("#sh")){const p=pmap[d.p],was=p?!!p.sv:t.classList.contains("on");if(p)p.sv=!was;closeSheet();T(was?"Quitado de guardados":"Guardado");return react(t)}
  if(d.lb)return lightbox(d.lb,+d.n||0);if(t.id==="sq")return srchOpen();if(d.srdel!=null){try{localStorage.setItem("tika_srch",JSON.stringify(srRecent().filter(x=>x!==d.srdel)))}catch(e){}return srSuggest()}if(d.sec!=null)return setSheet(d.sec);if(d.sr!=null){const i=$("#sqi");if(i)i.value=d.sr;return srRun(d.sr)}if(d.srt!=null)return srShow(+d.srt);
  if(d.mrp)return setReply(d.mrp);if(d.rplx){clearReply();return}if(d.qj){const e2=document.querySelector(`.bb[data-mid="${d.qj}"]`);if(e2)e2.scrollIntoView({block:"center",behavior:"smooth"});return}
  if(d.pcv)return openPost(d.pcv);if(d.vbig)return vidBig(d.vbig);if(d.nosg){localStorage.setItem("tika_nosg",JSON.stringify([...noSg(),d.nosg]));t.closest(".sgc").remove();return}if(d.unf)return unFollow(d.unf,d.k,t);
  if(t.id==="cmore")return chatMenu();if(d.cbg)return bgSheet();if(d.bgc!=null)return bgSet(d.bgc?{t:"c",v:d.bgc}:null);if(d.bgp)return bgSet({t:"p",v:d.bgp});if(t.id==="bgimg")return $("#bgf").click();
  if(t.id==="ccam")return $("#cc").click();if(t.id==="cgal")return $("#cf").click();if(t.id==="cstk")return stkSheet();
  if(d.shs)return shToggle(d.shs,t);if(t.id==="shgo")return shSend();if(d.shc)return shCopy();if(d.shw)return shWa();if(d.ast)return stkMenu(d.ast);if(d.asa)return addSticker(d.asa);if(t.id==="bn2")return notSheet();
  if(t.id==="wgo"){welcomeShow=false;return setupView()}if(t.id==="wgo2"){pre="";return route()}if(t.id==="mre")return resendMail();if(t.id==="mbk"){stopMail();return authView()}if(t.id==="cdo")return verifyCode();if(t.id==="sap"||t.id==="sap2")return $("#saf").click();
  if(d.epf)return fieldSheet(d.epf);if(d.epp)return photoMenu();if(d.epg)return $("#avf").click();if(d.epc)return $("#avc").click();if(d.epr)return avatarRemove();if(d.epm){const mm=document.querySelector("#sh .mm");return mm&&mm.remove()}if(d.epb)return editSheet();if(d.eps)return saveField(d.eps);if(d.epx)return epClose();
  if(d.lang){I18N.set(d.lang);cache={};pc={};closeSheet();return me?route():authView()}if(d.ht!=null){htab=+d.ht;cache[0]=null;return show(0)}if(d.fl)return followSheet(d.fu,d.fl);if(d.tgk)return tagSheet(tgS&&tgS.tag,d.tgk);if(d.tgm)return tagMore();if(d.mh)return msgHide(d.mh);if(d.tsoon)return soonTickets();
  if(d.m){mode=d.m;return authView()}if(t.id==="go")return doAuth();if(t.id==="fg")return forgot();if(t.id==="nr")return newPass();if(t.id==="cs")return doSetup();
  if(t.id==="lo"){closeSheet();return sb.auth.signOut()}
  if(d.t!=null)return show(+d.t);if(t.id==="bc"){if(bcLong){bcLong=false;return}return createPage()}if(t.id==="bm")return inboxSheet();
  if(d.pk){const i=$("#"+d.pk);return i&&i.click()}if(d.pkx){const i=$("#"+d.pkx);if(i){i.value="";pkShow(i)}return}if(d.x)return closeSheet();if(d.c){cmode=d.c;return createSheet()}if(t.id==="pub")return publish();
  if(t.id==="ep"){epDirty=false;return editSheet()}if(t.id==="shp")return shareProfile();if(t.id==="st"||t.id==="bs")return setSheet("");if(t.id==="bn")return notSheet();if(d.vp&&vmap[d.vp])return sheet(`${hd("Video")}${card(vmap[d.vp])}`);
  if(d.k){const pt={[d.k]:!me[d.k]};if(d.k==="dm_mutual_only"&&pt.dm_mutual_only)pt.dm_followers_only=false;if(d.k==="dm_followers_only"&&pt.dm_followers_only)pt.dm_mutual_only=false;return upd(pt)}if(d.th)return upd({theme:d.th});if(t.id==="gg")return google();if(t.id==="rq")return reqSheet();
  if(d.op!=null)return setOp(+d.op);if(d.pt!=null)return setPt(+d.pt);if(d.u)return profView(d.u);if(d.bk){history.back();return}
  if(d.un){const{data}=await sb.from("profiles").select("id").eq("username",d.un).maybeSingle();return data?profView(data.id):T("Usuario no encontrado")}
  if(d.s){if(d.s[0]==="#")return tagSheet(d.s.slice(1));return srchOpen(d.s,true)}
  if(d.f){const on=!!d.st,pv=d.pv==="1";if(on)delete fmap[d.f];else fmap[d.f]=pv?"pending":"accepted";t.dataset.st=on?"":(pv?"pending":"accepted");t.textContent=on?(pv?"Solicitar seguir":"Seguir"):(pv?"Solicitud enviada":"Siguiendo");t.classList.toggle("ghost",!on);
    const{error}=await(on?sb.from("follows").delete().match({follower:me.id,following:d.f}):sb.from("follows").insert({follower:me.id,following:d.f}));if(error){T(ERR(error));return profView(d.f)}return}
  if(d.ra){await sb.rpc("respond_follow",{p_follower:d.ra,p_accept:!!d.ok});return reqSheet()}
  if(t.id==="cs2"){if(lpDone){lpDone=false;return}const i=$("#ci"),v=i.value.trim();if(!v)return;t.disabled=true;const row={post_id:d.p,author:me.id,body:v};if(cmReply)row.parent_id=cmReply.id;
    const{data:nc,error}=await sb.from("comments").insert(row).select("id").single();if(error){t.disabled=false;return er(ERR(error))}if(cmReply)cmOpen.add(cmReply.id);cmReply=null;return commentSheet(d.p,nc&&nc.id)}
  if(d.cmm)return cmMenu(d.cmm,d.p,d.own==="1");
  if(d.dc){await sb.from("comments").delete().eq("id",d.dc);return commentSheet(d.p)}
  if(d.sh)return sharePost(d.sh);if(d.edp)return editPostSheet(d.edp);if(t.id==="edsave")return savePostEdit(d.p);if(d.op)return openPost(d.op);
  if(t.id==="apw")return acctPass();if(t.id==="aem")return acctMail();if(t.id==="aot")return acctOthers();
  if(d.set)return({rules:rulesSheet,support:supportSheet,blocked:blockedSheet,mod:modSheet,del:deleteSheet,acct:acctSheet,terms:()=>legalSheet("terms"),privacy:()=>legalSheet("privacy"),muted:mutedSheet,install:installSheet,resetrec:resetRec})[d.set]();
  if(d.mu)return muteUser(d.mu);if(d.um)return unmute(d.um,!!t.closest(".srow"));if(t.id==="rty")return route();if(t.id==="acc")return acceptTerms();if(t.id==="noacc"){closeSheet();return sb.auth.signOut()}
  if(d.rep!=null){const i=$("#ci");if(i){cmReply={id:d.rep,user:d.rn||""};i.value=d.rn?`@${d.rn} `:"";const b=$("#rpb");if(b){b.hidden=false;$("#rpu").textContent="@"+(d.rn||"")}i.focus()}return}
  if(d.rpx){cmReply=null;const b=$("#rpb");if(b)b.hidden=true;const i=$("#ci");if(i)i.value="";return}
  if(d.vr){const box=document.getElementById("rp-"+d.vr);if(!box)return;const open=box.hidden;box.hidden=!open;if(open)cmOpen.add(d.vr);else cmOpen.delete(d.vr);t.innerHTML=vrLbl(open,box.children.length);return}
  if(d.cl){const on=t.classList.contains("on"),s=t.querySelector("small"),n=Number(t.dataset.n)||0,n2=on?Math.max(0,n-1):n+1;t.classList.toggle("on",!on);t.dataset.n=n2;s.textContent=kfmt(n2);t.classList.remove("pop");void t.offsetWidth;if(!on)t.classList.add("pop");
    const{error}=on?await sb.from("comment_likes").delete().eq("comment_id",d.cl).eq("user_id",me.id):await sb.from("comment_likes").insert({comment_id:d.cl,user_id:me.id});
    if(error){t.classList.toggle("on",on);t.dataset.n=n;s.textContent=kfmt(n);er(ERR(error))}return}if(d.em){const i=$("#ci");if(i){i.value+=d.em;i.focus()}return}if(d.pm)return postMenu(d.pm);if(d.delp)return delPostSheet(d.delp);if(d.dpok)return delPost(d.dpok);if(d.rp)return reportSheet("post",d.rp);if(d.rc)return reportSheet("comment",d.rc);if(d.ru)return reportSheet("user",d.ru);if(d.pu)return userMenu(d.pu);
  if(d.rr){rpt.reason=d.rr;document.querySelectorAll("[data-rr]").forEach(b=>b.classList.toggle("on",b.dataset.rr===d.rr));return}if(t.id==="rsend")return sendReport();
  if(d.bl)return blockSheet(d.bl);if(d.bok)return doBlock(d.bok);if(d.ub)return unblock(d.ub);if(t.id==="spsend")return sendSupport();if(t.id==="dacc")return delAccount();if(d.ma)return modDo(d.mr,d.ma);
  if(d.ch)return openChat(d.ch);if(d.mb){recStop(false);return inboxSheet()}
  if(d.cu){const i=d.cu;recStop(false);closeSheet();return profView(i)}
  if(t.id==="cp"){const y=$("#ctray");if(y)y.hidden=!y.hidden;return}if(t.id==="cph"){$("#ctray").hidden=true;return $("#cf").click()}if(t.id==="cst"){$("#ctray").hidden=true;return stkSheet()}
  if(t.id==="cx")return sendMsg();if(t.id==="cm")return recStart();if(t.id==="rcx")return recStop(false);if(t.id==="rok")return recStop(true);
  if(d.mx){return closeMm()}if(d.me)return msgEdit(d.me);if(d.mc)return msgCopy(d.mc);if(d.md)return msgDel(d.md);if(d.ex)return endEdit();
  if(t.id==="stn"){const i=$("#sti");return i&&i.click()}if(d.ss)return sendSticker(d.sp);if(d.sd)return delSticker(d.sd,d.sp);
  if(d.bt)return buyTicket(d.bt,t);if(d.tb)return ticketSheet();if(d.dt)return confirmDonate(d.p,d.dt);if(d.dd)return donateSheet(d.dd);if(t.id==="dok")return doDonate(d.p,d.tier);if(t.id==="dan")return toggleAnon(d.p,d.tier);
  if(d.rt)return show(tab);if(t.id==="bd")return TICKETS==="soon"?soon():ticketSheet();if(d.r)return react(t)});
/* ---------- Enlaces del correo con la app ya abierta (v23) ---------- */
let linkBusy=false;
async function handleLink(){
  const h=location.hash.slice(1);if(linkBusy||!/access_token=|error_code=|error=/.test(h))return;
  const p=new URLSearchParams(h),t=p.get("type"),at=p.get("access_token"),rt=p.get("refresh_token");
  try{history.replaceState(null,"",location.pathname+location.search)}catch(_){}
  linkBusy=true;
  try{
    if(!at||!rt){linkErr=true;stopMail();return route()}
    stopMail();
    if(t==="recovery"){recMode=true;pre="rec"}else if(t==="signup")welcomeShow=true;
    const{error}=await sb.auth.setSession({access_token:at,refresh_token:rt});
    if(error){recMode=false;pre="";welcomeShow=false;linkErr=true;return route()}
    if(t==="recovery")return recView();
    route();
  }finally{linkBusy=false}
}
window.addEventListener("hashchange",handleLink);
if(NATIVE){try{
  const A=Capacitor.Plugins&&Capacitor.Plugins.App;
  const goLink=u=>{try{const h=new URL(u).hash;if(!h)return;try{Capacitor.Plugins.Browser&&Capacitor.Plugins.Browser.close()}catch(_){}
    location.hash=h;if(/^#[pu]=/.test(h))setTimeout(()=>{try{if(me)openHash()}catch(_){}},60)}catch(_){}};
  if(A){A.addListener("backButton",async()=>{let did=false;try{did=await appBack()}catch(_){}if(!did){try{A.exitApp()}catch(_){}}});A.addListener("appUrlOpen",ev=>goLink(ev.url));A.getLaunchUrl&&A.getLaunchUrl().then(r=>r&&r.url&&goLink(r.url)).catch(()=>{})}
}catch(_){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)handleLink()});
window.addEventListener("pageshow",handleLink);

sb.auth.onAuthStateChange((ev)=>{if(ev==="PASSWORD_RECOVERY"){recMode=true;return recView()}if(ev==="SIGNED_OUT"){recMode=false;me=null;chat=null;if(rtc){sb.removeChannel(rtc);rtc=null}return setTimeout(route,0)}if(!me&&!pre&&ev!=="TOKEN_REFRESHED")setTimeout(route,0)});
route();setInterval(()=>{if(me&&!document.hidden)bdot()},60000);
