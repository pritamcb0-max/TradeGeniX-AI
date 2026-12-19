const promptBox=document.getElementById('prompt'),chat=document.getElementById('chat');
function addBubble(text,who){const d=document.createElement('div');d.className='bubble '+who;d.textContent=text;chat.appendChild(d);d.scrollIntoView({behavior:'smooth',block:'nearest'});}
function send(text){text=(text||promptBox.value).trim();if(!text)return;addBubble(text,'user');promptBox.value='';addBubble('Thanks for your message! This is the TradeGeniX AI demo interface. To get real AI answers, connect an AI provider API key in the app configuration.','assistant');}
document.getElementById('send').addEventListener('click',()=>send());
promptBox.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}});
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{promptBox.value=b.dataset.prompt;send();}));
document.getElementById('newChat').addEventListener('click',()=>{chat.innerHTML='';promptBox.value='';});
document.getElementById('menu').addEventListener('click',()=>document.querySelector('.sidebar').classList.toggle('open'));
document.getElementById('mic').addEventListener('click',()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){addBubble('Voice input is not supported in this browser. Try Chrome on Android.','assistant');return;}const r=new SR();r.lang='hi-IN';r.onresult=e=>{promptBox.value=e.results[0][0].transcript;};r.start();});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
