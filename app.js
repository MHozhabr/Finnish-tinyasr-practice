const sentences=[
 {fi:"Minun kissa on parempi kuin sinun.",en:"My cat is better than yours."},
 {fi:"Minun täytyy lähteä nyt.",en:"I must leave now."},
 {fi:"Asun Vantaalla ja opiskelen suomea.",en:"I live in Vantaa and study Finnish."},
 {fi:"Tämä kirja on isompi kuin tuo.",en:"This book is bigger than that."},
 {fi:"Minä juon kahvia aamulla.",en:"I drink coffee in the morning."},
 {fi:"Huomenna on lauantai.",en:"Tomorrow is Saturday."},
 {fi:"En opiskele tänään illalla.",en:"I am not studying tonight."},
 {fi:"Katson elokuvaa kotona.",en:"I watch a film at home."}
];
let i=0;const $=id=>document.getElementById(id);
function show(){$("target").textContent=sentences[i].fi;$("translation").textContent=sentences[i].en;$("answer").value="";$("result").hidden=true;$("status").textContent="";}
$("next").onclick=()=>{i=(i+1)%sentences.length;show();};
$("speak").onclick=()=>{const u=new SpeechSynthesisUtterance(sentences[i].fi);u.lang="fi-FI";speechSynthesis.speak(u);};
const norm=s=>s.toLowerCase().replace(/[.,!?;:"]/g,"").trim().split(/\s+/).filter(Boolean);
// TODO(TinyASR): load a TinyASR language pack (.tzf.gz) with its WASM runtime,
// feed microphone audio frames, return the on-device transcript here.
// This demo intentionally does not bundle a model; see README.
async function transcribeWithTinyASR(/* audioFrames */){throw new Error("TinyASR model not bundled in this demo");}
$("record").onclick=()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){$("status").textContent="Recording is not supported in this browser. Type your answer instead, or plug in TinyASR WASM (see README).";return;}
 const r=new SR();r.lang="fi-FI";r.interimResults=false;
 $("status").textContent="Listening… puhu nyt 🎤";
 r.onresult=e=>{$("answer").value=e.results[0][0].transcript;$("status").textContent="Heard you. Press Check score.";};
 r.onerror=e=>{$("status").textContent="Could not record ("+e.error+"). Type instead.";};
 r.start();
};
$("check").onclick=()=>{
 const target=norm(sentences[i].fi),got=norm($("answer").value);
 if(!got.length){$("status").textContent="Type or record something first.";return;}
 let correct=0;const parts=target.map((w,idx)=>{const ok=got[idx]===w;if(ok)correct++;return `<span class="${ok?"ok":"bad"}">${w}</span>`;});
 const score=Math.round(correct/target.length*100);
 $("score").textContent=score+"%";$("diff").innerHTML=parts.join(" ");
 $("feedback").textContent=score===100?"Täydellinen! Perfect. 🎉":score>=70?"Hyvä! Almost there, check the red words.":"Ei haittaa. Listen, then try again slowly.";
 $("result").hidden=false;$("status").textContent="";
};
show();
