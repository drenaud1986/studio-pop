// Moteur repris de la v2 (dessins à la main, en SVG).
const INK='#24101a',SK='#f6c9a8';
const POSE={rest:[[-27,52],[27,52]],up:[[-40,-38],[40,-38]],point:[[-27,52],[56,4]],hold:[[-13,36],[15,36]],phone:[[-27,52],[27,-20]],face:[[-19,-10],[19,-10]],hip:[[-20,46],[20,46]],offer:[[-27,52],[48,28]],wide:[[-54,8],[54,8]],one:[[-27,52],[40,-40]],shh:[[-27,52],[5,-9]]};
const PROP={
phone:'<rect x="-6" y="-13" width="12" height="24" rx="3" fill="#24101a"/>',
menu:'<path d="M-15-20h30v36h-30z" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-9-11H9M-9-3H9M-9 5H4" stroke="#c4122f" stroke-width="2.5"/>',
plate:'<ellipse cy="-4" rx="25" ry="6" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-4-7q4-7 8 0" fill="none" stroke="#e5a100" stroke-width="4"/>',
glass:'<path d="M-7-20H7L5 4H-5z" fill="#9adcf5" stroke="#24101a" stroke-width="2"/>',
bill:'<path d="M-9-16h18v66l-5-5-4 5-4-5-5 5z" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-5-8H5M-5 0H5M-5 8H5M-5 16H5M-5 24H5" stroke="#24101a" stroke-width="2"/>',
money:'<rect x="-15" y="-10" width="30" height="17" rx="2" fill="#ff9ec4" stroke="#24101a" stroke-width="2"/><circle cy="-2" r="4" fill="#fff"/>',
tool:'<path d="M-3 12V-8a9 9 0 1 1 6 0v20z" fill="#9aa5b1" stroke="#24101a" stroke-width="2"/>',
cookie:'<circle r="11" fill="#d79548" stroke="#24101a" stroke-width="2"/><circle cx="-4" cy="-3" r="2" fill="#4a2410"/><circle cx="4" cy="2" r="2" fill="#4a2410"/><circle cx="1" cy="-6" r="1.8" fill="#4a2410"/>',
mic:'<path d="M-3 0h6v20h-6z" fill="#24101a"/><circle cy="-6" r="9" fill="#8893a0" stroke="#24101a" stroke-width="2"/>',
sock:'<path d="M-6-14H6V4l12 6q3 9-6 9L-6 10z" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-6-8H6M-6-2H6" stroke="#c4122f" stroke-width="3"/>',
paper:'<rect x="-14" y="-18" width="28" height="34" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-8-9H8M-8-2H8M-8 5H3" stroke="#8893a0" stroke-width="2"/>',
tin:'<rect x="-24" y="-14" width="48" height="26" rx="4" fill="#2b5fc4" stroke="#24101a" stroke-width="2"/><path d="M-24-5h48" stroke="#ffcf33" stroke-width="3"/>',
thread:'<rect x="-8" y="-13" width="16" height="5" fill="#d79548"/><rect x="-6" y="-8" width="12" height="13" fill="#e8417a"/><rect x="-8" y="5" width="16" height="5" fill="#d79548"/>',
broom:'<path d="M0-50V52" stroke="#a5672b" stroke-width="5"/><path d="M-13 74L-6 50H6l7 24z" fill="#ffcf33" stroke="#24101a" stroke-width="2"/>',
spoon:'<path d="M0 14V-8" stroke="#8893a0" stroke-width="4"/><ellipse cy="-14" rx="6" ry="9" fill="#c4ccd5" stroke="#24101a" stroke-width="2"/>'};
const HAT={chef:'<path d="M-19-42V-54q-13-3-9-15 6-9 15-4 13-13 25 0 12-4 15 5 2 11-8 14v12z" fill="#fff" stroke="#24101a" stroke-width="2"/>',
cap:'<path d="M-25-31q0-22 25-22t25 22z" fill="#2b5fc4"/><path d="M8-31h32" stroke="#1d4390" stroke-width="6" stroke-linecap="round"/>',
spy:'<path d="M-25-31q0-22 25-22t25 22z" fill="#24101a"/>',
crown:'<path d="M-20-40l-3-22 12 11L0-68l11 17 12-11-3 22z" fill="#ffcf33" stroke="#24101a" stroke-width="2"/>',
head:'<path d="M-26-24q0-28 26-28t26 28" fill="none" stroke="#24101a" stroke-width="5"/><rect x="-30" y="-30" width="9" height="16" rx="4" fill="#24101a"/><path d="M-26-15q2 13 15 11" fill="none" stroke="#24101a" stroke-width="3"/>'};
const eye=(x,m)=>m=='happy'||m=='sly'&&x>0?`<path d="M${x-4}-25q4-6 8 0" fill="none" stroke="${INK}" stroke-width="2.6"/>`:m=='sleep'?`<path d="M${x-4}-25h8" stroke="${INK}" stroke-width="2.6"/>`:m=='shock'?`<circle cx="${x}" cy="-25" r="5.5" fill="#fff" stroke="${INK}" stroke-width="1.8"/><circle cx="${x}" cy="-25" r="2" fill="${INK}"/>`:`<circle cx="${x}" cy="-25" r="2.8" fill="${INK}"/>`;
const MOUTH={happy:'<path d="M-8-14q8 13 16 0z" fill="#8c1530"/>',angry:'<path d="M-8-8q8-8 16 0" fill="none" stroke="#24101a" stroke-width="2.8"/>',shock:'<ellipse cy="-9" rx="5" ry="7" fill="#8c1530"/>',shout:'<path d="M-10-15h20q-1 14-10 14t-10-14z" fill="#8c1530"/>',flat:'<path d="M-6-10H6" stroke="#24101a" stroke-width="2.8"/>',sad:'<path d="M-7-7q7-7 14 0" fill="none" stroke="#24101a" stroke-width="2.6"/>',sly:'<path d="M-6-11q8 6 13-2" fill="none" stroke="#24101a" stroke-width="2.8"/>',sleep:'<ellipse cy="-9" rx="3.5" ry="3" fill="#8c1530"/>'};
const brow=m=>m=='angry'||m=='shout'?'<path d="M-15-36l10 4M15-36l-10 4" stroke="#24101a" stroke-width="3"/>':m=='sad'?'<path d="M-15-32l9-4M15-32l-9-4" stroke="#24101a" stroke-width="2.4"/>':'';
function man(g,x,y,s,m='happy',pose='rest',o={}){if(o.sheet)return `<g transform="translate(${x} ${y}) scale(${s})${o.r?` rotate(${o.r})`:''}"><path d="M-15 100v24M15 100v24" stroke="${g.leg}" stroke-width="13"/><path d="M0-56q30 0 31 36 14-6 28-22 10 6 6 16-12 26-32 34l8 98-14-7-13 7-14-7-14 7-13-7-14 7 8-98q-20-8-32-34-4-10 6-16 14 16 28 22 1-36 31-36z" fill="#fff" stroke="#24101a" stroke-width="2.5"/>${eye(-10,'shock')}${eye(10,'shock')}${m=='happy'?MOUTH.happy:MOUTH.shock}<g fill="#ffcf33"><circle cx="-12" cy="40" r="6"/><circle cx="14" cy="66" r="6"/><circle cx="-8" cy="88" r="5"/></g></g>`;const c=g,[L,R]=POSE[pose],sl=o.dark?'#33283a':c.top,
arm=(sx,h)=>`<path d="M${sx} 14Q${(sx+h[0])/2+(sx<0?-9:9)} ${(14+h[1])/2+7} ${h[0]} ${h[1]}" fill="none" stroke="${sl}" stroke-width="11" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="6.5" fill="${SK}"/>`,
back=c.k=='long'?`<path d="M-27-28Q-34 24-22 30H22Q34 24 27-28z" fill="${c.hair}"/>`:c.k=='tail'?`<path d="M16-38q32 2 24 48-14-6-20-30z" fill="${c.hair}"/>`:c.k=='bun'?`<circle cy="-54" r="13" fill="${c.hair}"/>`:'';
return `<g transform="translate(${x} ${y}) scale(${s})${o.r?` rotate(${o.r})`:''}">${o.hat=='chef'&&c.k=='bun'?'':back}<path d="M-13 66V122M13 66V122" stroke="${c.leg}" stroke-width="15"/><path d="M-22 125h17M5 125h17" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-6-4H6V8H-6z" fill="${SK}"/><path d="M-14 6H14Q25 7 26 20L23 78H-23L-26 20Q-25 7-14 6z" fill="${sl}"/>${o.apron?'<path d="M-13 18H13L17 76H-17z" fill="#fff"/>':''}${o.tie?'<path d="M-4 8H4L7 42 0 50-7 42z" fill="#c4122f"/>':''}${arm(-22,L)}<circle cy="-24" r="25" fill="${SK}"/><path d="M-26-22Q-28-51 0-51T26-22Q14-28 8-40-6-28-26-22z" fill="${c.hair}"/><circle cx="-15" cy="-14" r="4" fill="#f39a92"/><circle cx="15" cy="-14" r="4" fill="#f39a92"/>${eye(-9,m)}${eye(9,m)}${brow(m)}${MOUTH[m]||''}${c.gl||o.gl?`<g fill="none" stroke="#24101a" stroke-width="2"><circle cx="-10" cy="-25" r="8"/><circle cx="10" cy="-25" r="8"/><path d="M-2-25h4"/></g>`:''}${HAT[o.hat]||''}${o.l?`<g transform="translate(${L})">${PROP[o.l]}</g>`:''}${arm(22,R)}${o.p?`<g transform="translate(${R})">${PROP[o.p]}</g>`:''}</g>`}
const OBJ={door:'<path d="M112 70h52v170h-52z" fill="#fff" stroke="#24101a" stroke-width="3"/><circle cx="122" cy="160" r="4" fill="#24101a"/>',
window:'<path d="M18 40h60v70H18z" fill="#bfe8fb" stroke="#fff" stroke-width="6"/><path d="M48 40v70M18 75h60" stroke="#fff" stroke-width="4"/>',
table:'<path d="M10 232h160v14H10z" fill="#a5672b"/><path d="M22 246h12v74H22zM146 246h12v74h-12z" fill="#7d4a1b"/>',
cloth:'<path d="M8 228h164l8 92H0z" fill="#fff"/><path d="M8 228h164l2 16H6z" fill="#c4122f"/>',
desk:'<path d="M0 226h180v94H0z" fill="#2b5fc4"/><path d="M0 226h180v12H0z" fill="#7fa8f5"/>',
shelf:'<path d="M20 92h140v9H20z" fill="#a5672b"/><g transform="translate(120 79)">'+PROP.tin+'</g>',
news:'<path d="M0 0h180v320H0z" fill="#1d3f8f"/><circle cx="90" cy="105" r="70" fill="#3d6cd0"/><path d="M20 105h140M90 35v140M42 55q48 30 96 0M42 155q48-30 96 0" stroke="#86aaf2" stroke-width="3" fill="none"/>',
board:'<path d="M20 36h140v84H20z" fill="#25573f" stroke="#a5672b" stroke-width="6"/><path d="M38 62h70M38 80h92M38 98h44" stroke="#fff" stroke-width="3"/>',
star:'<path d="M90 24l10 21 23 3-17 16 5 23-21-11-21 11 5-23-17-16 23-3z" fill="#ffcf33"/>',
lego:'<g transform="translate(100 296)"><path d="M-14-7h28V9h-28z" fill="#c4122f" stroke="#24101a" stroke-width="2"/><path d="M-10-12h7v5h-7zM3-12h7v5H3z" fill="#c4122f" stroke="#24101a" stroke-width="2"/></g>',
boom:'<path d="M90 96l22-44 10 40 42-20-20 42 32 22-40 8 6 40-38-26-32 28 2-44-44-6 36-24-22-38z" fill="#ffcf33"/>',
sofa:'<path d="M6 196q0-22 22-22h124q22 0 22 22v70H6z" fill="#8a5fc0"/><path d="M0 214h26v66H0zM154 214h26v66h-26z" fill="#6e47a0"/><path d="M26 240h128v40H26z" fill="#a27bd4"/><g transform="translate(46 226) rotate(-14)"><circle r="21" fill="#f6c9a8"/><path d="M-21-3q1-20 21-20t21 20q-20-9-42 0z" fill="#4a3324"/><path d="M-12 2h8M4 2h8" stroke="#24101a" stroke-width="2.6"/><ellipse cy="11" rx="5" ry="4" fill="#8c1530"/></g><path d="M62 236h92q8 0 8 10v26H54z" fill="#17a398"/><path d="M78 196h12l-12 12h12M98 176h16l-16 16h16" fill="none" stroke="#24101a" stroke-width="4"/>',
tinbig:'<path d="M20 200h140v90H20z" fill="#2b5fc4" stroke="#24101a" stroke-width="4"/><path d="M20 224h140" stroke="#ffcf33" stroke-width="7"/><path d="M28 200h124" stroke="#24101a" stroke-width="10"/><g transform="translate(58 188) scale(1.8)">'+PROP.thread+'</g><g transform="translate(96 184) scale(1.6) rotate(20)">'+PROP.thread+'</g><path d="M124 196l16-52M140 196l-14-50" stroke="#9aa5b1" stroke-width="5"/>',
split:'<path d="M0 0h180v156H0z" fill="#ffd9e5"/><path d="M0 164h180v156H0z" fill="#cfe6ff"/><path d="M0 160h180" stroke="#24101a" stroke-width="5"/>'};
OBJ.cat='<g transform="translate(134 252)"><path d="M26 30q26-4 16-36" fill="none" stroke="#555" stroke-width="8" stroke-linecap="round"/><ellipse cy="20" rx="27" ry="28" fill="#777"/><circle cy="-18" r="20" fill="#777"/><path d="M-19-24l1-19 14 9zM19-24l-1-19-14 9z" fill="#777"/><path d="M-11-20h7M4-20h7" stroke="#24101a" stroke-width="3"/><path d="M-3-12h6l-3 4z" fill="#f39a92"/></g>';
OBJ.map='<path d="M14 40h92v120H14z" fill="#fff" stroke="#24101a" stroke-width="3"/><path d="M28 74q0-14 14-12 6-12 18-4 14 0 12 14z" fill="#7fa8f5"/><path d="M34 82l-4 10M48 82l-4 10M62 82l-4 10" stroke="#2b5fc4" stroke-width="4"/><circle cx="76" cy="128" r="15" fill="#ffcf33"/>';
OBJ.foot='<g transform="translate(116 284) scale(1.3)">'+PROP.sock+'</g>';
Object.assign(PROP,{
scis:'<path d="M-3 0L6-26M4 0L-6-26" stroke="#8893a0" stroke-width="4"/><circle cx="-5" cy="4" r="5" fill="none" stroke="#c4122f" stroke-width="3"/><circle cx="6" cy="4" r="5" fill="none" stroke="#c4122f" stroke-width="3"/>',
lock:'<path d="M-6-8q-12 24 2 40 12 12 0 26 22-8 14-28-10-16-2-38z" fill="#5b3420" stroke="#24101a" stroke-width="2"/>',
teddy:'<g stroke="#24101a" stroke-width="2" fill="#b9793f"><circle cx="-9" cy="-24" r="5"/><circle cx="9" cy="-24" r="5"/><ellipse cy="4" rx="13" ry="14"/><circle cy="-15" r="12"/></g><circle cx="-4" cy="-17" r="1.8" fill="#24101a"/><circle cx="4" cy="-17" r="1.8" fill="#24101a"/><path d="M-3-10h6" stroke="#24101a" stroke-width="2"/>',
remote:'<rect x="-5" y="-22" width="11" height="32" rx="3" fill="#24101a"/><circle cy="-16" r="2.5" fill="#c4122f"/>',
roll:'<path d="M8-6h10v58l-5-4-5 4z" fill="#fff" stroke="#24101a" stroke-width="2"/><circle r="12" fill="#fff" stroke="#24101a" stroke-width="2"/><circle r="4" fill="#d79548"/>',
balloon:'<path d="M0 6q6 14 0 26" fill="none" stroke="#24101a" stroke-width="2"/><ellipse cy="-14" rx="16" ry="20" fill="#c4122f" stroke="#24101a" stroke-width="2"/><path d="M-7-22q2-6 6-7" stroke="#fff" stroke-width="3" fill="none"/>',
salt:'<path d="M-7-12H7L9 8H-9z" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-6-18H6v6H-6z" fill="#8893a0" stroke="#24101a" stroke-width="2"/>',
cushion:'<path d="M-24-20q24 6 48 0-6 20 0 40-24-6-48 0 6-20 0-40z" fill="#8a5fc0" stroke="#24101a" stroke-width="2.5"/><path d="M0-7l3 5 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#ffcf33"/>',
fries:'<path d="M-8-8v-14M-3-8v-18M3-8v-15M8-8v-17" stroke="#e5a100" stroke-width="4"/><path d="M-12-8h24l-3 20H-9z" fill="#c4122f" stroke="#24101a" stroke-width="2"/>',
cam:'<rect x="-15" y="-11" width="30" height="20" rx="3" fill="#24101a"/><circle r="7" fill="#9adcf5" stroke="#fff" stroke-width="2"/>'});
Object.assign(HAT,{
robot:'<path d="M0-52V-66" stroke="#24101a" stroke-width="3"/><circle cy="-69" r="5" fill="#c4122f"/><path d="M-27-30V-52H27v22z" fill="#aeb8c2" stroke="#24101a" stroke-width="2"/>',
police:'<path d="M-25-34q-8-20 25-22 33 2 25 22z" fill="#1d3f8f"/><path d="M-25-33h50" stroke="#24101a" stroke-width="6"/><circle cy="-45" r="4.5" fill="#ffcf33"/>',
pilot:'<path d="M-25-34q-8-20 25-22 33 2 25 22z" fill="#fff" stroke="#24101a" stroke-width="2"/><path d="M-26-33h52" stroke="#24101a" stroke-width="7"/><path d="M-9-45H9" stroke="#e5a100" stroke-width="4"/>',
doc:'<path d="M-26-30q0-24 26-24t26 24z" fill="#8fdcc0" stroke="#24101a" stroke-width="2"/>'});
Object.assign(OBJ,{
sofa2:OBJ.sofa.slice(0,OBJ.sofa.indexOf('<g transform')),
lift:'<path d="M12 30h156v212H12z" fill="#c9d1d9" stroke="#24101a" stroke-width="4"/><path d="M90 30v212" stroke="#24101a" stroke-width="2"/><rect x="62" y="10" width="56" height="18" rx="4" fill="#24101a"/><path d="M84 23l6-8 6 8z" fill="#ff5b4d"/>',
hublots:'<g fill="#bfe8fb" stroke="#fff" stroke-width="6"><rect x="14" y="48" width="36" height="48" rx="16"/><rect x="72" y="48" width="36" height="48" rx="16"/><rect x="130" y="48" width="36" height="48" rx="16"/></g>',
seat:'<path d="M56 196q0-18 18-18h64q18 0 18 18v90H56z" fill="#2b5fc4" stroke="#24101a" stroke-width="3"/><path d="M66 178v24h80v-24z" fill="#fff"/>',
frames:'<g fill="#fff" stroke="#a5672b" stroke-width="6"><path d="M16 34h52v62H16zM112 34h52v62h-52z"/></g><path d="M24 88l14-24 12 14 10-10v20z" fill="#17a398"/><circle cx="138" cy="64" r="16" fill="#c4122f"/>',
socle:'<path d="M22 262h72v58H22z" fill="#fff" stroke="#24101a" stroke-width="3"/><path d="M36 282h44" stroke="#24101a" stroke-width="3"/>',
road:'<path d="M50 250h80l50 70H0z" fill="#4a4450"/><path d="M90 254v14M90 280v18" stroke="#fff" stroke-width="6"/>',
mirror:'<rect x="24" y="30" width="132" height="110" rx="14" fill="#d8f2fb" stroke="#fff" stroke-width="7"/><path d="M44 74l34-30M50 96l60-52" stroke="#fff" stroke-width="5"/>',
bed:'<path d="M4 236h172v58H4z" fill="#fff" stroke="#24101a" stroke-width="3"/><path d="M4 252h172v42H4z" fill="#8fdcc0"/><g transform="translate(90 226) scale(1.35)">'+PROP.teddy+'</g>',
lamp:'<path d="M90 0v24" stroke="#24101a" stroke-width="5"/><path d="M54 48q36-48 72 0z" fill="#ffcf33" stroke="#24101a" stroke-width="3"/><path d="M54 50h72l40 200H14z" fill="#fff" opacity=".45"/>',
price:'<path d="M90 18l14 14 20-4 4 20 19 8-9 18 9 18-19 8-4 20-20-4-14 14-14-14-20 4-4-20-19-8 9-18-9-18 19-8 4-20 20 4z" fill="#c4122f"/><text x="90" y="82" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="26" fill="#fff">99,99</text>',
night:'<path d="M0 0h180v320H0z" fill="#2c2358"/><circle cx="142" cy="46" r="20" fill="#ffe9a3"/><circle cx="134" cy="40" r="18" fill="#2c2358"/><g fill="#fff"><circle cx="30" cy="36" r="2.5"/><circle cx="70" cy="22" r="2"/><circle cx="96" cy="60" r="2.5"/><circle cx="24" cy="88" r="2"/></g>',
curt:'<path d="M0 0h180v22H0z" fill="#8a5fc0"/><path d="M0 20q14 110-2 220H-2zM180 20q-14 110 2 220z" fill="#8a5fc0"/>'});
export { man, OBJ, PROP, HAT, POSE, MOUTH };
