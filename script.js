const passagePlainText = `The Artisan's Unusual Adventure.

An artisan named Leo lived in a small village. He was known for creating beautiful wooden sculptures. One day, he wanted to ascertain whether a mysterious cave near the mountains really contained hidden treasure.

Unlike an ascetic monk who cared little about worldly things, Leo dreamed of adventure. He did not ascribe every strange event to magic, but he was curious enough to investigate.

As Leo approached the cave, he heard some villagers casting aspersions on the place. They claimed that anyone who entered would disappear forever. Still, Leo continued because he aspired to discover the truth.

Inside the cave, he was suddenly assailed by hundreds of bats. After recovering from the shock, he carefully assessed the situation. Through assiduous effort, he found an ancient map hidden behind a rock.

The discovery helped assuage his fears. Using his astute observation skills, he followed the map to a hidden chamber. There he found not gold, but an old asylum built centuries ago for travelers seeking shelter.

Leo realized that the villagers' fears were greatly exaggerated. To atone for spreading rumors himself when he was younger, he decided to tell everyone the truth.

Years later, his courage helped him attain great respect in the village. People often attributed his success to luck, but his friends knew it came from hard work and determination.

His story was certainly not atypical of heroes, but his audacious decision to enter the cave inspired many young people. Soon, his tale became a popular ballad sung throughout the region.

The villagers learned an important lesson: fear and ignorance can be the bane of wisdom, but curiosity and courage can lead to remarkable discoveries.`;

const vocab = [
  ['artisan','/ˈɑːrtɪzən/','n. 工匠；手艺人','The artisan carved a wooden bird.'],
  ['ascertain','/ˌæsərˈteɪn/','v. 查明；确定','Leo wanted to ascertain the truth.'],
  ['ascetic','/əˈsetɪk/','adj./n. 苦行的；苦行者','The ascetic monk avoided luxury.'],
  ['ascribe','/əˈskraɪb/','v. 把……归因于','Do not ascribe every problem to luck.'],
  ['aspersions','/əˈspɜːrʒənz/','n. 诽谤；中伤','The villagers cast aspersions on the cave.'],
  ['aspire','/əˈspaɪr/','v. 渴望；立志','He aspired to discover the truth.'],
  ['assail','/əˈseɪl/','v. 攻击；猛烈袭击','Bats assailed him in the cave.'],
  ['assess','/əˈses/','v. 评估；判断','He assessed the situation calmly.'],
  ['assiduous','/əˈsɪdʒuəs/','adj. 勤勉的；坚持不懈的','Assiduous effort helped him find the map.'],
  ['assuage','/əˈsweɪdʒ/','v. 缓和；减轻','The discovery assuaged his fear.'],
  ['astute','/əˈstuːt/','adj. 敏锐的；精明的','His astute eyes noticed the map.'],
  ['asylum','/əˈsaɪləm/','n. 庇护所；避难所','The chamber was an old asylum.'],
  ['atone','/əˈtoʊn/','v. 弥补；赎罪','He tried to atone for spreading rumors.'],
  ['attain','/əˈteɪn/','v. 获得；达到','He attained great respect.'],
  ['attribute','/əˈtrɪbjuːt/','v. 把……归因于','They attributed his success to luck.'],
  ['atypical','/eɪˈtɪpɪkəl/','adj. 非典型的','His story was not atypical of heroes.'],
  ['audacious','/ɔːˈdeɪʃəs/','adj. 大胆的；无畏的','His audacious choice inspired others.'],
  ['ballad','/ˈbæləd/','n. 民谣；叙事歌','The story became a popular ballad.'],
  ['bane','/beɪn/','n. 祸根；灾星','Fear can be the bane of wisdom.']
];

const voiceSelect = document.getElementById('voiceSelect');
const rateRange = document.getElementById('rateRange');
const rateValue = document.getElementById('rateValue');
const audio = document.getElementById('realAudio');
let voices = [];
let utterance = null;
let usingRealAudio = false;

function populateVoices(){
  voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  const naturalRank = v => {
    const name = (v.name || '').toLowerCase();
    let score = 0;
    ['natural','neural','premium','enhanced','google','microsoft','samantha','ava','allison','jenny','aria','michelle','serena','karen'].forEach((key,i)=>{ if(name.includes(key)) score += 20-i; });
    if(v.lang === 'en-US') score += 5;
    return score;
  };
  voices.sort((a,b)=> naturalRank(b)-naturalRank(a));
  voiceSelect.innerHTML = '';
  voices.forEach((voice, i)=>{
    const opt=document.createElement('option');
    opt.value=i;
    opt.textContent=`${voice.name} · ${voice.lang}`;
    voiceSelect.appendChild(opt);
  });
}

function speakText(text){
  stopAll();
  utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voices[voiceSelect.value] || voices[0] || null;
  utterance.lang = utterance.voice?.lang || 'en-US';
  utterance.rate = parseFloat(rateRange.value);
  utterance.pitch = 1.0;
  utterance.volume = 1.0;
  speechSynthesis.speak(utterance);
}

function playPassage(){
  stopAll();
  audio.currentTime = 0;
  audio.play().then(()=>{ usingRealAudio = true; }).catch(()=>{
    usingRealAudio = false;
    speakText(passagePlainText);
  });
}
function stopAll(){
  speechSynthesis.cancel();
  audio.pause();
  audio.currentTime = 0;
}
function pauseAll(){
  if(usingRealAudio && !audio.paused) audio.pause();
  else speechSynthesis.pause();
}
function resumeAll(){
  if(usingRealAudio) audio.play().catch(()=>{});
  else speechSynthesis.resume();
}

document.getElementById('playPassage').addEventListener('click', playPassage);
document.getElementById('pausePassage').addEventListener('click', pauseAll);
document.getElementById('resumePassage').addEventListener('click', resumeAll);
document.getElementById('stopPassage').addEventListener('click', stopAll);
rateRange.addEventListener('input',()=>{rateValue.textContent=`${parseFloat(rateRange.value).toFixed(2)}x`;});

const grid = document.getElementById('vocabGrid');
vocab.forEach(([word,phonetic,def,ex])=>{
  const card=document.createElement('div');
  card.className='vocab-card';
  card.innerHTML=`<h3>${word}</h3><div class="phonetic">${phonetic}</div><p class="definition">${def}</p><p class="example">${ex}</p><button class="word-btn" data-word="${word}">🔊 发音</button>`;
  grid.appendChild(card);
});

grid.addEventListener('click', e=>{
  if(e.target.matches('.word-btn')) speakText(e.target.dataset.word);
});

populateVoices();
if ('speechSynthesis' in window) {
  speechSynthesis.onvoiceschanged = populateVoices;
}
