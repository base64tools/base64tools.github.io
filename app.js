(() => {
'use strict';
const tools = [
  {id:'base64',name:'Base64',title:'Base64 encoder & decoder',icon:'64',category:'ENCODING',desc:'Turn text into Base64 and back again. Unicode-friendly, with no data uploads.',sample:'Hello, developer!',example:'Hello, developer!  →  SGVsbG8sIGRldmVsb3BlciE=',note:'Base64 is encoding, not encryption. UTF-8 supports international text and emoji. URL-safe Base64 is accepted when decoding.',actions:['Encode','Decode']},
  {id:'json-formatter',name:'JSON formatter',title:'Make sense of your JSON.',icon:'{ }',category:'FORMATTING',desc:'Format, compact, and validate JSON without leaving your browser.',sample:'{"project":"base64tools","ready":true,"tools":["encode","format"]}',example:'{"hello":"world"}\n\n{\n  "hello": "world"\n}',note:'Formatting uses two-space indentation. Parsing can change number precision beyond JavaScript’s safe integer range and collapses duplicate keys. Use strings for large identifiers.',actions:['Format','Minify','Validate']},
  {id:'url-encoder',name:'URL encoder',title:'Give every character its place.',icon:'%20',category:'ENCODING',desc:'Encode or decode a URL component, query value, or special character.',sample:'hello world & coffee',example:'hello world & coffee  →  hello%20world%20%26%20coffee',note:'This tool encodes URL components, not whole URLs. A plus sign remains a plus sign when decoding; form-urlencoded conversion is a different operation.',actions:['Encode','Decode']},
  {id:'js-escape',name:'JavaScript escape',title:'Strings, safely escaped.',icon:'\\n',category:'ENCODING',desc:'Escape text into a double-quoted JavaScript-compatible JSON string, or unescape it.',sample:'Hello "world"\nA new line.',example:'Hello "world"  →  "Hello \\"world\\""',note:'Unescape accepts a JSON string literal including its double quotes. It never executes JavaScript. Escaping a string is not HTML sanitization.',actions:['Escape','Unescape']},
  {id:'js-beautifier',name:'JS beautifier',title:'A little room for your code.',icon:'JS',category:'FORMATTING',desc:'Turn compressed JavaScript into readable, consistently indented code.',sample:'function greet(name){return {message:"Hello "+name,ready:true};}',example:'function greet() {\n  return "hello";\n}',note:'Formatting uses js-beautify, loaded from a third-party CDN. Code is not executed. Formatting is not syntax validation.',actions:['Beautify']},
  {id:'md5',name:'MD5 hash',title:'A checksum in a moment.',icon:'#',category:'HASHING',desc:'Generate an MD5 checksum from UTF-8 text for legacy, non-security workflows.',sample:'hello',example:'hello  →  5d41402abc4b2a76b9719d911017c592',note:'MD5 is not secure for passwords, signatures, or adversarial integrity checks. This page loads CryptoJS from a third-party CDN.',actions:['Generate hash']},
  {id:'uuid-generator',name:'UUID generator',title:'Fresh IDs. Zero friction.',icon:'ID',category:'GENERATORS',desc:'Generate cryptographically random version 4 UUIDs, individually or in batches.',sample:'',example:'550e8400-e29b-41d4-a716-446655440000',note:'UUID v4 uses random values, not a device address or timestamp. Generate 1–100 IDs at a time. Random identifiers have a very small, non-zero collision probability.',actions:['Generate UUIDs']},
  {id:'timestamp-converter',name:'Timestamp converter',title:'Put a date to that number.',icon:'01',category:'CONVERTERS',desc:'Convert Unix seconds or milliseconds to UTC, or an ISO date to Unix time.',sample:'1735689600',example:'1735689600 seconds  →  2025-01-01T00:00:00.000Z',note:'Select the timestamp unit explicitly. For date input, use an ISO timestamp with Z or an offset, such as 2025-01-01T00:00:00Z, to avoid timezone ambiguity.',actions:['Timestamp to date','Date to timestamp']}
];
const page = location.pathname.split('/').pop().replace('.html','');
const tool = tools.find(t => t.id === page);
const el = (tag, className, text) => {const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n;};
const link = (href, cls, text) => {const a=el('a',cls,text);a.href=href;return a;};
const button = (text, handler, cls='') => {const b=el('button',cls,text);b.type='button';b.addEventListener('click',handler);return b;};
const app=document.getElementById('app');
const skip=link('#main','skip','Skip to workspace');app.append(skip);
const sidebar=el('aside','sidebar');
const brand=link('index.html','brand','');brand.append(el('b','','{b}'),el('span','','base64tools.'));sidebar.append(brand,el('p','nav-label','YOUR DEVELOPER TOOLKIT'));
const nav=el('nav');nav.setAttribute('aria-label','Tools');
const home=link('index.html','nav-link','All tools');if(!tool)home.setAttribute('aria-current','page');nav.append(home);
for(const t of tools){const a=link(t.id+'.html','nav-link','');a.append(el('i','',t.icon),el('span','',t.name));if(t===tool)a.setAttribute('aria-current','page');nav.append(a);}
sidebar.append(nav);const bottom=el('div','sidebar-bottom');bottom.append(el('strong','','Small tools. Less friction.'),el('span','','No accounts. No saved inputs.\nBuilt for the everyday work.'));sidebar.append(bottom);app.append(sidebar);
const shell=el('div','main-shell');const top=el('header','topbar');top.append(el('span','','Workspace / '+(tool?tool.name:'All tools')));const privacy=el('span','','Runs in your browser');privacy.prepend(el('i','live-dot'));top.append(privacy);shell.append(top);
const main=el('main');main.id='main';shell.append(main);app.append(shell);
const intro=el('section','intro'+(!tool?' home-intro':''));const heading=el('div');heading.append(el('div','eyebrow',tool?tool.category+' / '+tool.name:'THE EVERYDAY DEVELOPER TOOLKIT'),el('h1','',tool?tool.title:'Less busywork. More building.'),el('p','',tool?tool.desc:'Useful little tools for the things you do every day. Encode, format, convert, and get back to what matters.'));intro.append(heading);if(tool)intro.append(el('div','tool-mark',tool.icon));main.append(intro);
if(!tool){
  const search=el('input','search');search.type='search';search.placeholder='Find a tool...';search.setAttribute('aria-label','Find a tool');main.append(search);
  const grid=el('div','tool-grid');for(const t of tools){const card=link(t.id+'.html','tool-card','');card.append(el('i','',t.icon),el('h2','',t.name),el('p','',t.desc),el('span','','Open tool →'));card.dataset.search=(t.name+' '+t.category).toLowerCase();grid.append(card);}main.append(grid);
  const none=el('p','no-results','No matching tools. Try “JSON” or “encode”.');none.hidden=true;main.append(none);
  search.addEventListener('input',()=>{let visible=0;for(const card of grid.children){card.hidden=!card.dataset.search.includes(search.value.trim().toLowerCase());if(!card.hidden)visible++;}none.hidden=visible>0;});
}else buildWorkspace();
const footer=el('footer');footer.append(el('span','','base64tools. / Made for your workflow'),el('span','','Input stays in this page.'));main.append(footer);

function buildWorkspace(){
  const workspace=el('section','workspace');workspace.setAttribute('aria-label',tool.name+' workspace');const bar=el('div','toolbar');const actions=el('div','actions');const options=el('div','options');
  let charset,unit,format,count;
  function select(label,entries){const l=el('label','',label+' ');const s=el('select');for(const [value,text] of entries){const o=el('option','',text);o.value=value;s.append(o);}l.append(s);options.append(l);return s;}
  if(page==='base64')charset=select('Character set',[['utf-8','UTF-8'],['ascii','ASCII'],['latin1','ISO-8859-1']]);
  if(page==='timestamp-converter')unit=select('Unit',[['seconds','Seconds'],['ms','Milliseconds']]);
  if(page==='uuid-generator'){const label=el('label','','Quantity ');count=el('input');count.type='number';count.min=1;count.max=100;count.value=1;label.append(count);options.append(label);format=select('Format',[['lower-hyphen','Lowercase'],['upper-hyphen','Uppercase'],['lower-nohyphen','Lowercase, no hyphens'],['upper-nohyphen','Uppercase, no hyphens']]);}
  const editors=el('div','editors');const input=el('textarea');input.id='input';input.spellcheck=false;input.placeholder=page==='timestamp-converter'?'1735689600 or 2025-01-01T00:00:00Z':'Paste your '+(page==='base64'?'text or Base64':page==='json-formatter'?'JSON':'text')+' here...';input.setAttribute('autocapitalize','off');
  const output=el('textarea');output.id='output';output.readOnly=true;output.spellcheck=false;output.placeholder='Your result will appear here.';
  const status=el('div','status','Ready when you are. Paste an input or try an example.');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  const inputMeta=el('span'),outputMeta=el('span');
  let valid=false;
  function message(text,error=false){status.textContent=text;status.classList.toggle('error',error);}
  function stats(){inputMeta.textContent=input.value.length.toLocaleString()+' characters';outputMeta.textContent=output.value.length.toLocaleString()+' characters';copy.disabled=download.disabled=!valid;}
  function invalidate(){valid=false;output.value='';message('Input changed. Run an action to update the result.');stats();}
  const copy=button('Copy',async()=>{try{await navigator.clipboard.writeText(output.value);message('Copied to clipboard.');}catch{output.focus();output.select();message('Clipboard unavailable. Result selected; use Ctrl/Cmd+C.',true);}},'text-btn');
  const download=button('Download',()=>{const url=URL.createObjectURL(new Blob([output.value],{type:'text/plain;charset=utf-8'}));const a=link(url,'','');a.download=page+'-result.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);message('Result download requested.');},'text-btn');
  function panel(field,title,meta,buttons){const p=el('div','editor');const h=el('div','editor-head');const label=el('label','',title);label.htmlFor=field.id;const controls=el('div');controls.append(...buttons);h.append(label,controls);const m=el('div','editor-meta');m.append(meta,el('span','',field===input?'PLAIN TEXT':'READ ONLY'));p.append(h,field,m);return p;}
  const example=button('Example',()=>{input.value=tool.sample;invalidate();input.focus();},'text-btn');
  const clear=button('Clear',()=>{input.value='';invalidate();message('Workspace cleared.');input.focus();},'text-btn');
  editors.append(panel(input,'Input',inputMeta,[example,clear]),panel(output,'Output',outputMeta,[copy,download]));
  if(page==='uuid-generator'){input.placeholder='Choose the quantity and format above, then generate your IDs.';input.readOnly=true;example.hidden=clear.hidden=true;}
  for(const [index,action] of tool.actions.entries())actions.append(button(action,()=>run(action),index===0?'primary':''));
  bar.append(actions,options);workspace.append(bar,editors,status);main.append(workspace);
  const below=el('div','under-workspace');below.append(el('span','','No input is uploaded or saved by this app.'),el('span','','Shortcut: Ctrl / Cmd + Enter to '+tool.actions[0].toLowerCase()));main.append(below);
  const notes=el('section','notes');const ex=el('article','note');ex.append(el('h2','','A quick example'),el('pre','',tool.example));const about=el('article','note');about.append(el('h2','','Good to know'),el('p','',tool.note));notes.append(ex,about);main.append(notes);
  input.addEventListener('input',invalidate);options.addEventListener('change',invalidate);input.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run(tool.actions[0]);}});stats();
  function run(action){
    try{
      if(input.value.length>1000000)throw new Error('Please keep input below 1,000,000 characters to keep the browser responsive.');
      const text=input.value;let result;
      switch(page){
        case 'base64':result=action==='Encode'?ToolCore.encode(text,charset.value):ToolCore.decode(text,charset.value);break;
        case 'json-formatter':{const data=JSON.parse(text);result=action==='Validate'?'Valid JSON':JSON.stringify(data,null,action==='Format'?2:0);break;}
        case 'url-encoder':result=action==='Encode'?encodeURIComponent(text):decodeURIComponent(text);break;
        case 'js-escape':if(action==='Escape')result=JSON.stringify(text);else{result=JSON.parse(text);if(typeof result!=='string')throw new Error('Enter a double-quoted JSON string literal.');}break;
        case 'js-beautifier':if(typeof js_beautify!=='function')throw new Error('Formatter library unavailable. Check your connection and reload.');result=js_beautify(text,{indent_size:2});break;
        case 'md5':if(typeof CryptoJS==='undefined')throw new Error('Hash library unavailable. Check your connection and reload.');result=CryptoJS.MD5(text).toString();break;
        case 'uuid-generator':result=Array.from({length:ToolCore.count(count.value)},()=>{const bytes=crypto.getRandomValues(new Uint8Array(16));bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');let id=hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20);if(format.value.includes('upper'))id=id.toUpperCase();if(format.value.includes('nohyphen'))id=id.replace(/-/g,'');return id;}).join('\n');break;
        case 'timestamp-converter':if(action==='Timestamp to date')result=ToolCore.timestamp(text,unit.value);else{if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/.test(text.trim()))throw new Error('Use an ISO date with seconds and timezone, for example 2025-01-01T00:00:00Z.');const ms=Date.parse(text);if(!Number.isFinite(ms))throw new Error('Invalid date.');result=String(unit.value==='ms'?ms:Math.floor(ms/1000));}break;
      }
      output.value=result;valid=true;message(action+' complete.');
    }catch(e){output.value='';valid=false;message(e instanceof URIError?'Invalid URL encoding or Unicode text.':e.message,true);}
    stats();
  }
}
})();
