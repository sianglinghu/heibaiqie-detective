/* 每章情境插圖（內嵌 SVG） */
window.ART = (()=>{
const W=(inner,bg='#143252')=>`<svg viewBox="0 0 600 300" role="img" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;border-radius:14px;background:${bg}">${inner}</svg>`;
const T=(x,y,s,t,c='#fff7ef',w=700,a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-weight="${w}" text-anchor="${a}" font-family="Noto Sans TC,sans-serif">${t}</text>`;
const tray=(x,y,c,lab)=>`<rect x="${x}" y="${y}" width="70" height="26" rx="5" fill="#d9d4cc"/><ellipse cx="${x+35}" cy="${y+10}" rx="26" ry="9" fill="${c}"/>${lab?`<rect x="${x+20}" y="${y+18}" width="30" height="7" fill="#fff"/>`:''}`;
const drops=(x,y,n)=>Array.from({length:n},(_,i)=>`<path d="M${x+i*11} ${y+(i%2)*6} q4 7 0 9 q-4 -2 0 -9z" fill="#8fd3ff"/>`).join('');
return {
market: W(`
 <rect x="0" y="0" width="600" height="300" fill="#1b3550"/>
 <rect x="0" y="0" width="600" height="70" fill="#0f243b"/><path d="M0 70 L600 70 L600 84 L0 84Z" fill="#2c4a66"/>
 ${[40,170,300,430,560].map(x=>`<rect x="${x-4}" y="84" width="8" height="170" fill="#2c4a66"/>`).join('')}
 ${[105,235,365,495].map(x=>`<circle cx="${x}" cy="100" r="9" fill="#ffd27a"/><path d="M${x-40} 250 L${x} 108 L${x+40} 250Z" fill="#ffd27a" opacity=".12"/><rect x="${x-46}" y="190" width="92" height="40" rx="4" fill="#3a5876"/>`).join('')}
 <rect x="0" y="254" width="600" height="46" fill="#10273e"/>
 ${[105,235,365,495].map(x=>`<ellipse cx="${x}" cy="272" rx="44" ry="5" fill="#ffd27a" opacity=".35"/>`).join('')}
 ${Array.from({length:40},(_,i)=>`<path d="M${(i*53)%600} ${(i*37)%250} l-6 18" stroke="#9cc8e8" stroke-width="1.5" opacity=".5"/>`).join('')}
 ${T(300,46,20,'信義市場','#ffd27a',900)}
`),
stall: W(`
 <rect x="0" y="0" width="600" height="300" fill="#143252"/>
 <rect x="40" y="170" width="520" height="16" rx="4" fill="#3a5876"/><rect x="40" y="186" width="520" height="90" fill="#22405e"/>
 ${[0,1,2,3,4].map(i=>`<ellipse cx="${130+i*14}" cy="${160-i*6}" rx="60" ry="12" fill="#f4f1ea" stroke="#c9c3b8"/>`).join('')}
 <ellipse cx="330" cy="158" rx="46" ry="12" fill="#f4f1ea" stroke="#c9c3b8"/>${Array.from({length:14},(_,i)=>`<rect x="${300+(i*7)%56}" y="${150+(i%3)*3}" width="16" height="2" fill="#f2c14e" transform="rotate(${i*13} 330 155)"/>`).join('')}
 <rect x="430" y="96" width="34" height="62" rx="6" fill="#3b2315"/><rect x="438" y="80" width="18" height="18" rx="3" fill="#c0392b"/><rect x="433" y="116" width="28" height="22" fill="#f4f1ea"/>
 ${T(447,131,9,'醬油膏','#3b2315',700)}${T(330,190,13,'薑絲','#fff7ef',400)}${T(130,200,13,'空盤疊好了','#fff7ef',400)}
`),
cat: W(`
 <rect x="0" y="0" width="600" height="300" fill="#10273e"/>
 <rect x="360" y="20" width="200" height="230" rx="8" fill="#6f7b86"/><rect x="368" y="28" width="184" height="214" rx="4" fill="#9fb4c4" opacity=".55"/>
 <rect x="360" y="250" width="200" height="10" fill="#4b5560"/>
 <ellipse cx="330" cy="270" rx="170" ry="16" fill="#5fb7e6" opacity=".5"/>
 <path d="M150 262 Q140 200 168 176 L180 150 L196 172 Q214 168 230 172 L246 150 L254 178 Q276 206 262 262 Z" fill="#2b1a12"/>
 <circle cx="196" cy="200" r="6" fill="#f5d547"/><circle cx="228" cy="200" r="6" fill="#f5d547"/><path d="M208 212 L216 212 L212 218Z" fill="#ff8a8a"/>
 <path d="M262 250 Q300 240 296 210" stroke="#2b1a12" stroke-width="10" fill="none" stroke-linecap="round"/>
 ${T(212,60,26,'「喵。」','#fff7ef',900)}
`),
chun: W(`
 <rect x="0" y="0" width="600" height="300" fill="#143252"/>
 <path d="M190 300 Q190 200 300 190 Q410 200 410 300Z" fill="#c2561a"/><rect x="250" y="210" width="100" height="90" fill="#f4f1ea" opacity=".9"/>
 <circle cx="300" cy="130" r="58" fill="#f1c9a5"/><path d="M242 120 Q250 60 300 64 Q352 60 360 120 Q350 92 300 92 Q252 92 242 120Z" fill="#9a9a9a"/>
 <circle cx="280" cy="132" r="5" fill="#2b1a12"/><circle cx="320" cy="132" r="5" fill="#2b1a12"/><path d="M286 160 Q300 152 314 160" stroke="#2b1a12" stroke-width="3" fill="none"/>
 <g transform="rotate(-10 430 220)"><rect x="400" y="180" width="70" height="90" rx="3" fill="#fff7ef"/>${[0,1,2,3,4,5].map(i=>`<rect x="410" y="${194+i*11}" width="${30+(i*13)%22}" height="3" fill="#9aa3ab"/>`).join('')}</g>
 ${T(435,170,13,'訂單','#fff7ef',700)}
`),
p: W(`
 <rect x="0" y="0" width="600" height="300" fill="#0f243b"/>
 <rect x="30" y="30" width="540" height="40" rx="6" fill="#ff8a1f"/>${T(300,58,22,'阿春黑白切','#2b1a12',900)}
 <rect x="50" y="90" width="200" height="180" rx="8" fill="#9aa3ab"/><rect x="58" y="98" width="184" height="164" rx="4" fill="#cfe6f2"/>
 ${tray(70,110,'#e98aa0')}${tray(160,110,'#7a2e22')}${tray(70,150,'#b8435a')}${tray(160,150,'#e7c7a8')}${tray(70,190,'#a2362c')}${tray(160,190,'#f0d6c0')}
 <path d="M250 92 L330 120 L330 262 L250 270z" fill="#b7c0c8" stroke="#7b848c" stroke-width="3"/>${T(290,200,14,'門開著','#2b1a12')}
 <ellipse cx="200" cy="285" rx="150" ry="12" fill="#5fb7e6" opacity=".55"/>
 <rect x="120" y="276" width="22" height="9" fill="#fff" transform="rotate(-12 131 280)"/><rect x="220" y="280" width="22" height="9" fill="#fff" transform="rotate(10 231 284)"/>
 <rect x="400" y="170" width="130" height="90" rx="10" fill="#555"/><ellipse cx="465" cy="170" rx="65" ry="14" fill="#9b6b3a"/>
 <rect x="440" y="260" width="50" height="14" fill="#333"/>${T(465,225,15,'滷鍋：火關了','#fff7ef')}
 <circle cx="500" cy="110" r="32" fill="#fff7ef"/><path d="M500 110 L481 99 M500 110 L509 122" stroke="#2b1a12" stroke-width="4" stroke-linecap="round"/>${T(500,160,15,'清晨 4:50')}
`),
c1: W(`
 <rect x="30" y="30" width="230" height="240" rx="8" fill="#fff7ef"/>${T(145,62,18,'阿春姨的訂單','#2b1a12',900)}
 ${['血液管道與幫浦 2','空氣會流過的 2','食物會經過的 5','裝尿的 1','生小豬用的 1','過濾血液的 1','會呼吸的肌肉 1','嘴巴裡的軟骨 1'].map((t,i)=>T(50,92+i*22,15,t,i===1?'#d4500a':'#2b1a12',i===1?900:400,'start')).join('')}
 <path d="M340 130 L360 280 L500 280 L520 130z" fill="#6f8fa8"/><rect x="335" y="124" width="190" height="14" rx="6" fill="#56738a"/>
 <rect x="345" y="150" width="170" height="125" fill="#5fb7e6" opacity=".6"/>
 <path d="M385 140 q20 -24 50 -6 q26 -16 40 8 q-6 22 -45 18 q-40 4 -45 -20z" fill="#f2a2b4"/>${T(430,118,15,'7 號盤：浮起來')}
 <ellipse cx="400" cy="262" rx="26" ry="10" fill="#6d2418"/><ellipse cx="455" cy="265" rx="22" ry="9" fill="#8a3a2a"/><ellipse cx="490" cy="260" rx="16" ry="8" fill="#5a1d14"/>
 ${T(445,298,14,'其他盤都沉下去','#d9c2ae',400)}
`),
c2: W(`
 ${T(160,40,20,'美玉姐鍋裡的那條')}${T(440,40,20,'店裡還在的軟管')}
 <circle cx="160" cy="150" r="78" fill="#f3e3d3"/><circle cx="160" cy="150" r="52" fill="#143252"/>
 <path d="M90 120 A78 78 0 1 1 100 200" fill="none" stroke="#fff" stroke-width="12" opacity=".9"/>
 ${T(160,262,15,'切開後撐得圓圓的，一圈圈白色環','#fff7ef',400)}
 <path d="M360 150 q80 -46 160 0 q-80 40 -160 0z" fill="#c9776a"/><path d="M380 150 q60 -20 120 0 q-60 16 -120 0z" fill="#7d3a30"/>
 ${T(440,262,15,'切開後塌扁，只有肌肉層','#fff7ef',400)}
`),
c3: W(`
 <path d="M150 110 L170 270 L390 270 L410 110z" fill="#5a5a5a"/><ellipse cx="280" cy="110" rx="130" ry="22" fill="#8b5a2b"/>
 <rect x="175" y="125" width="210" height="135" fill="#a86a32" opacity=".85"/>
 <path d="M210 150 q30 -10 60 0 M290 190 q30 -10 60 0 M220 230 q30 -10 60 0" stroke="#d7a06a" stroke-width="5" fill="none"/>
 ${T(280,300-8,15,'整鍋從表面到鍋底都凝成凍','#fff7ef',400)}
 <rect x="470" y="60" width="26" height="170" rx="13" fill="#fff7ef"/><rect x="477" y="150" width="12" height="74" fill="#ff8a1f"/><circle cx="483" cy="236" r="20" fill="#ff8a1f"/>${T(483,40,20,'15°C')}
 <circle cx="80" cy="80" r="44" fill="#fff7ef"/><path d="M80 80 L80 48 M80 80 L66 66" stroke="#2b1a12" stroke-width="5"/>${T(30,150,14,'阿凱：「4:30 才關火」','#fff7ef',400,'start')}
`),
c4: W(`
 <rect x="20" y="30" width="250" height="240" rx="12" fill="#d9d4cc"/>${T(145,60,17,'生腸那一盤','#2b1a12',900)}
 <path d="M145 240 L145 170 Q145 130 95 110 Q55 95 60 70 M145 170 Q145 130 195 110 Q235 95 230 70" stroke="#e7b8a4" stroke-width="22" fill="none" stroke-linecap="round"/>
 ${T(145,262,14,'兩條長彎管會合成 Y 字','#2b1a12',400)}
 <rect x="300" y="30" width="280" height="240" rx="12" fill="#fff7ef"/>${T(440,60,17,'冷藏櫃溫度紀錄','#2b1a12',900)}
 <path d="M330 240 L560 240 M330 240 L330 80" stroke="#2b1a12" stroke-width="2"/>
 <path d="M330 210 L380 212 L420 208 L440 210 L470 175 L500 140 L530 115 L560 100" stroke="#d4500a" stroke-width="4" fill="none"/>
 <circle cx="440" cy="210" r="6" fill="#d4500a"/>${T(440,232,13,'3:32 門被打開','#2b1a12',700)}
 ${T(345,258,12,'1:00','#2b1a12',400)}${T(550,258,12,'4:50','#2b1a12',400)}
`),
c5a: W(`
 <rect x="0" y="0" width="600" height="300" fill="#2f3b45"/>
 ${Array.from({length:22},(_,i)=>`<path d="M${20+i*27} ${10+(i%5)*12} l-8 22" stroke="#8fb3cc" stroke-width="2"/>`).join('')}
 <ellipse cx="110" cy="70" rx="80" ry="30" fill="#5b6b78"/><ellipse cx="170" cy="60" rx="60" ry="26" fill="#6a7b88"/>
 ${T(140,140,22,'15°C・濕度 80%')}${T(140,170,16,'露點約 11.6°C','#cfe6f2',400)}
 <rect x="320" y="110" width="220" height="90" rx="10" fill="#cfd6dc"/><ellipse cx="430" cy="140" rx="80" ry="22" fill="#b8435a"/>
 ${drops(330,170,19)}${T(430,100,16,'5°C 的托盤冒出水珠')}
 <rect x="440" y="230" width="60" height="22" fill="#fff" transform="rotate(18 470 241)"/><path d="M360 285 q70 -10 180 0" stroke="#5fb7e6" stroke-width="10" fill="none" opacity=".7"/>
 ${T(430,295,13,'標籤泡水掉落','#fff7ef',400)}
`,'#2f3b45'),
c5b: W(`
 ${T(300,34,20,'凌晨時間線：誰在場？')}
 ${[1,2,3,4,5].map(h=>{const x=110+(h-1)*110;return `<path d="M${x} 50 L${x} 270" stroke="#2c4a66" stroke-dasharray="4 4"/>${T(x,292,14,h+':00','#d9c2ae',400)}`}).join('')}
 ${T(60,95,15,'阿凱','#fff7ef',700,'middle')}<rect x="110" y="80" width="0" height="22"/><rect x="495" y="80" width="55" height="22" rx="6" fill="#9fd36b"/>${T(300,96,13,'不在（車上睡覺）','#d9c2ae',400)}
 ${T(60,155,15,'林大哥')}<rect x="385" y="140" width="28" height="22" rx="6" fill="#ff8a1f"/>
 ${T(60,215,15,'美玉姐')}<rect x="440" y="200" width="30" height="22" rx="6" fill="#5ec8e5"/>
 <rect x="390" y="240" width="160" height="16" rx="6" fill="#8fd3ff" opacity=".7"/>${T(470,234,13,'門開著・水珠越積越多','#cfe6f2',400)}
`),
end: W(`
 <rect x="0" y="0" width="600" height="300" fill="#ff8a1f"/>
 ${T(300,120,46,'破案！','#2b1a12',900)}
 ${T(300,175,22,'一盤黑白切裡，至少有兩頭豬、','#2b1a12',700)}${T(300,208,22,'四雙手，還有基隆的天氣。','#2b1a12',700)}
`,'#ff8a1f')
};
})();
