// Resolution-independent product plates based on the provided transparent dashboard screenshots.
// Rebuild with node illustrations.cjs. All coordinates are in the 1536 x 1024 reference space.
const fs=require('fs'),icons=JSON.parse(fs.readFileSync('dist/icons.js','utf8').split('const icons=')[1]);
let body='';
const W='#f6f8fc',M='#c3c9d3',B='#29abff',L='#3a404a',P='#171b22',G='#5feb98';
const add=s=>body+=s;
const rect=(x,y,w,h,c=P,r=13,s=L,t=1)=>add(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${t}"/>`);
const path=(d,s=L,t=1,fill='none')=>add(`<path d="${d}" stroke="${s}" stroke-width="${t}" fill="${fill}"/>`);
const line=(x,y,u,v,s=L,t=1)=>path(`M${x} ${y}L${u} ${v}`,s,t);
const circle=(x,y,r,c='none',s=L,t=1)=>add(`<circle cx="${x}" cy="${y}" r="${r}" stroke="${s}" stroke-width="${t}" fill="${c}"/>`);
const txt=(x,y,string,size=16,b=400,color=W,anchor='start')=>add(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${b}" text-anchor="${anchor}" fill="${color}">${String(string).replaceAll('&','&amp;')}</text>`)
const mid=(x,y,string,size,b,c)=>txt(x,y,string,size,b,c,'middle')
function ico(x,y,name,size=20,c=M){add(`<g transform="translate(${x} ${y}) scale(${size/24})" fill="none" stroke="${c}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${icons[name]||icons.circle}</g>`)}
function btn(x,y,w,h,label,active=false,sym='',size=15){
 rect(x,y,w,h,active?'url(#sky)':'url(#chip)',Math.min(11,h/3),active?'#2e9aff':'#414550')
 if(sym)ico(x+13,y+h/2-9,sym,18,active?W:M);
 mid(x+w/2+(sym?10:0),y+h/2+size*.35,label,size,active?600:450,active?W:M)
}
function frame(x,y,w,h,r=23){
 rect(x,y,w,h,'url(#base)',r,'#00468a',3)
 rect(x+3,y+3,w-6,h-6,'none',r-2,'#31445d',1)
}
function start(transform){add(`<g transform="${transform}">`)}
function end(){add('</g>')}
function save(n){
 fs.writeFileSync('dist/assets/screens/'+n+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="4608" height="3072" viewBox="0 0 1536 1024"><defs>${[['base','#141a22','#090b0f'],['card','#22262f','#12151d'],['chip','#2a2e37','#181b23'],['sky','#08a4ff','#016aef'],['wash','#1e304a','#111621']].map(([k,a,b])=>`<linearGradient id="${k}" x2=".28" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}<linearGradient id="area" x2="0" y2="1"><stop stop-color="#008bff" stop-opacity=".46"/><stop offset="1" stop-color="#008bff" stop-opacity=".03"/></linearGradient><radialGradient id="sphere" cx=".33" cy=".24" r=".75"><stop stop-color="#39e7ff"/><stop offset=".58" stop-color="#0183ff"/><stop offset=".88" stop-color="#224efb"/><stop offset="1" stop-color="#76d9ff"/></radialGradient><radialGradient id="glow"><stop stop-color="#0073ff" stop-opacity=".86"/><stop offset="1" stop-color="#0073ff" stop-opacity="0"/></radialGradient></defs><g font-family="Inter,Helvetica Neue,Arial,sans-serif" letter-spacing="-.35" xml:space="preserve">${body}</g></svg>`);
 body=''
}
function mark(x,y,gravity=false){
 rect(x,y,34,34,'url(#sky)',9,'#1687ed')
 mid(x+17,y+25,gravity?'G':'C',23,700)
 if(!gravity)line(x+16,y+19,x+25,y+14,W,2.6)
 txt(x+46,y+23,gravity?'Gravity':'Chroniq',19,650);txt(x+120,y+23,'OS',19,650,B)
}
function base(title,active,items,delta=45){
 frame(57,62,1422,878);
 rect(73,77,247,847,'url(#card)',18);
 mark(91,98);ico(280,105,'panel-left-close');line(74,151,319,151);txt(97,185,'Demo workspace',16,500,M);ico(277,169,'chevron-down')
 let y=222;items.forEach(([k,s])=>{
 if(!s){line(87,y-21,303,y-21);txt(96,y+6,k,15,450,M);y+=delta;return}
 if(k===active)rect(84,y-23,224,42,'#13355a',10,'#214769')
 ico(99,y-12,s,20,k===active?B:M);txt(134,y+4,k,16,k===active?600:440,k===active?B:W);y+=delta
 });
 rect(87,851,218,40,'url(#chip)');mid(122,876,'Light',14,400,M);mid(268,876,'Dark',14,400,M);rect(159,854,73,33,'#10131a',8);mid(195,876,'Auto',14,600)
 rect(342,78,1119,60,'url(#card)',16);txt(362,115,'Demo workspace    /',16,400,M);txt(532,115,title,17,650);btn(1057,90,265,36,'Search workspace…       ⌘K',false,'search',14);ico(1350,96,'bell',22);circle(1369,97,4,B);ico(1412,92,'circle-user-round',32);
}
const main=[['Overview','layout-dashboard'],['Inbox','mail'],['Tasks','square-check'],['Contacts','users'],['Meetings','calendar-check'],['Calendar','calendar-days'],['Recordings','video'],['AI & Growth'],['Pipeline','columns-3'],['Follow-ups','send'],['Campaigns','megaphone'],[''],['Integrations','plug'],['Settings','settings']];
function curve(x,y,w,h,points,stroke='#008bff',fill=false,dot=false){
 const xy=points.map((n,i)=>[x+w*i/(points.length-1),y+h*(1-n/100)]);
 let d='M'+xy[0];for(let i=1;i<xy.length;i++){
 const [a,b]=xy[i-1],[c,e]=xy[i],j=(c-a)*.38;d+=' C'+(a+j)+' '+b+' '+(c-j)+' '+e+' '+c+' '+e}
 if(fill)path(d+' L'+(x+w)+' '+(y+h)+' H'+x+'Z','none',0,'url(#area)');
 path(d,stroke,3.5);if(dot)xy.forEach(([x,y])=>circle(x,y,5,W,stroke,2))
}
function chart(x,y,w,h,mini=false){
 const inc=mini?50:80;
 for(let j=0;j<6;j++){const v=y+h*j/5;line(x,v,x+w,v,'#303641');txt(x-10,v+5,(5-j)*inc,mini?10:14,400,M,'end')}
 Array.from({length:mini?5:15}).forEach((_,i,a)=>mid(x+10+i*(w-24)/(a.length-1),y+h+22,'Mar '+Math.min(30,1+i*(mini?7:2)),mini?10:14,400,M))
 const a=[0,15,88,81,58,78,68,63,65,71,64,74,78,84,64,67,69,76,25,52,65,73,75,91,79,86,53,14,0],b=[0,8,17,22,16,23,30,35,32,32,28,40,32,38,44,37,31,30,24,17,25,29,34,41,48,39,46,26,0],c=[0,2,6,10,4,6,10,16,12,22,15,26,15,19,31,19,22,16,7,13,9,10,15,22,19,26,16,2,0];
 curve(x,y,w,h,a,'#008aff',true);curve(x,y,w,h,b,'#29df82');curve(x,y,w,h,c,'#807bfc')
}
frame(74,74,1390,877,18);
txt(109,119,'Gravity AI Campaigns',29,700);btn(420,94,142,34,'Demo workspace',false,'',13);btn(1240,94,190,36,'Workspace Settings',false,'settings',14);
line(76,194,1461,194);btn(110,146,142,40,'Dashboard',true,'layout-dashboard');
['Campaigns','Reports','Connections'].forEach((s,i)=>{ico(282+i*152,155,['megaphone','file-text','plug'][i]);txt(311+i*152,171,s,16,450,M)});
txt(111,240,'Gravity AI Campaign Performance',30,670);txt(111,268,'Campaign activity and results for the selected period  ·  Demo workspace',17,400,M);
btn(1099,225,142,38,'Sync Now',true,'rotate-ccw');txt(1292,250,'View Campaigns',16,450,M);
rect(106,294,1326,76,'url(#card)');txt(134,337,'Date Range');btn(230,310,232,42,'Last 30 Days          ⌄',false,'calendar-days');txt(508,337,'Channels (Demo)');btn(636,311,380,40,'LinkedIn   ×          Email   ×                  ⌄');txt(1060,336,'Configurable channels include LinkedIn and email',14,400,M)
;[['Total Outreach','5,240','Messages sent across channels'],['Engaged Prospects','1,932','Replied, clicked, or engaged'],['Engagement Rate','36.9%','Engaged ÷ Outreach']].forEach(([k,n,d],i)=>{
 const x=106+i*445;rect(x,389,432,128,'url(#card)',17);txt(x+26,423,k,18,500);txt(x+26,468,n,39,680);txt(x+26,496,d,16,400,M);circle(x+373,453,32,'#1e232b',L,i===2?7:1);
 if(i===2)path('M1369 421 A32 32 0 0 1 1391 476','#23e576',7);else ico(x+357,437,i?'users':'send',32,B)
});
rect(106,539,1326,391,'url(#base)',18);txt(129,577,'Campaign Activity Trend',25,650);txt(129,604,'Last 30 Days  ·  Demo workspace',16,400,M);
btn(997,565,245,40,'Daily       Weekly       Monthly');btn(1260,565,150,40,'Line       Area');
['Outreach Sent','Engagements','Replies'].forEach((a,i)=>{circle(148+i*162,641,6,['#0189ff','#30eb70','#7f70fc'][i]);txt(164+i*162,646,a,15)});
chart(170,683,1230,204);
save('gravity-campaigns');
function lanes(x,y,w,h,compact=false){
 const dx=w/4;
 const names=['Acme Co.','Pioneer Labs','Crest Media','Vertex Group','Nexa Consulting','Summit Digital','BlueStone Inc.','Arcade Systems','Cedar Tech','Evergreen Co.','Lumen Partners','Maple Systems'];
 ['Interested','Meeting booked','Proposal sent','Closed won'].forEach((title,i)=>{
 const left=x+i*dx,ww=dx-10;rect(left,y,ww,h,'#161a20',12);
 txt(left+14,y+30,title,compact?15:18,620);mid(left+ww-28,y+30,3,15,500,M)
 for(let j=0;j<3;j++){
 const n=i*3+j,top=y+51+j*((h-55)/3),sel=n===6&&!compact;
 rect(left+8,top,ww-16,(h-55)/3-7,sel?'url(#wash)':'url(#chip)',10,sel?B:L,sel?3:1)
 txt(left+19,top+25,compact?names[n]:'Opportunity '+['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliet','Kilo','Lima'][n],compact?14:17,620)
 if(compact)txt(left+ww-16,top+25,'$'+[12,8,6,15,10,12,20,18,14,16,12,8][n]+',000',14,550,W,'end')
 else {txt(left+19,top+50,['New Business','Expansion','New Business','Product Demo','Solution Review','Discovery','Commercial Proposal','Pricing & Terms','Final Proposal','Deal Closed','Contract Signed','Onboarded'][n],15,400,M);txt(left+19,top+108,'Jan '+(15+n),14,450,M);btn(left+ww-143,top+87,127,29,title,false,'',13)}
 ico(left+19,top+(compact?41:61),'briefcase-business',16,B);txt(left+42,top+(compact?54:74),compact?'Add client':'Add contact',14,480,B);
 }
 })
}
function pipeHead(x,y,w,small){
 txt(x,y,'Pipeline',30,670);txt(x+131,y-2,small?'24 opportunities':'12 opportunities',16,400,M);btn(x+w-193,y-32,193,40,'New Opportunity',true,'plus');
 const f=small?.77:1;
 ;['Search opportunities…','All stages         ⌄','All priorities       ⌄','All sources        ⌄'].forEach((s,i)=>btn(x+f*[0,318,493,670][i],y+25,f*(i?161:302),39,s,false,i?'':'search',small?13:15))
 rect(x,y+83,w,41,'url(#chip)',11);['Open pipeline','Proposal sent','Closed won'].forEach((s,i)=>{const xx=x+17+i*(small?212:234);txt(xx,y+109,s,15,400,M);txt(xx+110,y+109,(small?['$120,000','$92,000','$28,000']:['$480,000','$210,000','$95,000'])[i],16,600,[W,B,G][i])})
}
base('Pipeline','Pipeline',main);pipeHead(345,211,1095,false);
rect(389,354,999,14,'#151820',7);rect(391,356,370,10,'#44464f',5);ico(349,349,'chevron-left');ico(1404,349,'chevron-right');
lanes(345,396,1110,487);save('sales-pipeline');
frame(207,132,1124,648,40);rect(232,158,204,584,'url(#card)');mark(248,171,true);txt(298,212,'by ChroniqAI',12,450,M);
['Demo workspace','Overview','Inbox','Pipeline','Campaigns','Contacts','Meetings'].forEach((t,i)=>{if(i===3)rect(241,340,185,34,'#133c63');if(i)ico(254,236+i*37,['','layout-dashboard','mail','columns-3','megaphone','users','calendar-days'][i],17);txt(i?285:255,249+i*37,t,15,450,i===3?B:W)})
rect(454,159,844,52,'url(#card)');txt(476,191,'Demo workspace    /    Pipeline',15,550);btn(1054,166,224,36,'Search workspace…',false,'search',14);
pipeHead(457,258,839,true);lanes(457,400,853,309,true);
path('M383 806 H510 Q548 806 574 826 H1015 Q1050 803 1080 803 H1155','#1d7dff',7);path('M383 806 H510 Q548 806 574 826 H1015 Q1050 803 1080 803 H1155',W,2);circle(780,826,8,'#75baff',W,4)
start('rotate(-1.2 260 721)');frame(37,506,446,402,24);txt(74,548,'Campaigns',21,650);btn(364,521,97,30,'Sync Now',true,'rotate-ccw',12);
['Connections','Accepted','Acceptance Rate'].forEach((k,i)=>{const x=67+134*i;rect(x,573,128,87,'url(#chip)');txt(x+9,596,k,12,500,M);txt(x+9,624,['4,200','1,680','40.0%'][i],22,650);txt(x+9,644,['Invitations sent','Prospects accepted',''][i],11,400,M)});txt(69,691,'Campaign Performance',16,650);txt(74,718,'●   Connections Sent        ●   Connections Accepted       ●   Messages',11,420,M);chart(98,749,359,112,true);end();
start('rotate(-1 1310 742)');frame(1111,570,391,337,26);txt(1140,622,'Inbox',24,680);btn(1343,592,123,34,'Compose',true,'square-pen',14);btn(1138,639,73,33,'All (42)',true,'',13);txt(1221,661,'Email (24)       LinkedIn (18)',15,500);
['Northbridge Co.','Altitude Partners','Rivermere Ltd.','Maple Systems'].forEach((s,i)=>{const y=705+i*49;ico(1165,y,'mail',16);txt(1195,y+3,s,14,600);txt(1195,y+22,['Project discussion','Proposal review','Next steps','Client handoff'][i],13,400,M);txt(1422,y+5,'Mar '+(29-i),12,400,M);line(1144,y+31,1475,y+31)});end();save('gravity-os-flagship');
base('Calendar','Calendar',main);txt(344,203,'Calendar',30,650);btn(1286,176,160,43,'New Meeting',true,'plus');btn(344,228,278,40,'Calendar      Meeting Intelligence')
rect(339,293,789,597,'url(#base)');btn(396,308,58,34,'Today');ico(468,314,'chevron-left');ico(501,314,'chevron-right');txt(549,332,'Mon, Mar 10 – Sun, Mar 16',16,580);btn(795,308,153,34,'Search events…',false,'search',13);btn(960,308,157,34,'Day    Week    Month',false,'',13);
for(let j=0;j<10;j++){
 const y=420+j*52;line(339,y,1127,y,'#2c3039');txt(396,y+22,((8+j)%12+1)+(j<3?' AM':' PM'),14,400,M,'end')
}
;['Mon','Tue','Wed','Thu','Fri'].forEach((d,i)=>{const x=407+i*144;line(x,360,x,886);mid(x+72,386,d+', Mar '+(10+i),14,600);mid(x+72,408,[3,4,3,3,4][i]+' events',13,400,M)})
;['Team Sync','Project Update','Client Discussion','Roadmap Review','Weekly Wrap','Product Review','Planning Session','Stakeholder Sync','Design Check-in','Next Steps'].forEach((t,i)=>{const x=412+i%5*144,y=421+[1,2,3,1.5,2,5,6,7,5,6.5][i]*52;rect(x,y,135,49,'#112949',7,'#5aacff');txt(x+9,y+17,['10','11','12','10:30','11','2','3','4','2','3:30'][i]+(i<5&&i!==2?' AM':' PM'),12,550,'#92ddff');txt(x+9,y+36,t,13,600)});
rect(1143,293,315,597,'url(#base)');ico(1162,312,'sparkles',19,B);txt(1191,329,'Meeting summary',18,650);rect(1158,348,287,129,'url(#card)');txt(1171,373,'Project Update Meeting',16,650);txt(1171,393,'Wed, Mar 12   ·   30 min   ·   Team Meeting',12,450,M);
['Reviewed project progress, aligned on','upcoming milestones, and discussed','resource needs for the next phase.'].forEach((s,i)=>txt(1171,422+i*20,s,14,400,M));
line(1158,500,1441,500);ico(1161,513,'square-check',19,B);txt(1187,528,'Next steps',16,600);
['Confirm scope for next milestone','Share updated project plan','Schedule a follow-up for status review'].forEach((s,i)=>{rect(1163,546+31*i,16,16,P,4,'#8d97a9');txt(1189,559+i*31,s,13)});
line(1158,642,1442,642);ico(1161,657,'mail',19,B);txt(1187,673,'Draft follow-up',16,600);rect(1158,688,286,119,'url(#card)');
['Hi team,','','Thanks for the productive discussion today.','Sharing the key takeaways, next steps and','the updated timeline for your reference.'].forEach((s,i)=>txt(1171,713+i*19,s,13,400,M));
btn(1158,824,286,43,'Draft follow-up',true,'square-pen');save('calendar-meeting');
base('Email Hub','Inbox',main);txt(373,188,'Inbox',28,600);txt(465,187,'12 conversations',16,450,M);btn(890,155,330,42,'Inbox           Scheduled          Templates');btn(1305,155,151,42,'Compose',true,'square-pen');rect(370,216,460,688,'url(#base)');rect(845,216,615,688,'url(#base)');btn(386,227,92,38,'All (12)',true);btn(488,227,94,38,'Email (8)');btn(595,227,126,38,'LinkedIn (4)');ico(791,235,'list-filter');
['Northvale Pharma','Crestfield Biosciences','Rivermark Health','Brightline Therapeutics','Evercrest Medical','Pioneer Diagnostics'].forEach((n,i)=>{
 const y=281+104*i;if(!i)rect(372,y,456,104,'url(#wash)',13,'#008cff',2);else line(372,y,826,y);
 ico(405,y+20,i===1||i===3?'messages-square':'mail',21,i%2?B:M);txt(442,y+32,n,18,600);txt(812,y+31,i===0?'Today':i===1?'Yesterday':'Dec '+(25-i),14,420,M,'end');
 txt(442,y+58,['Partnership discussion','Product walkthrough','Proposal for pilot program','Connect regarding system integration','Renewal and next steps','Request for product information'][i],16,580);
 txt(442,y+82,['Hi team, we’d like to explore a partnership…','Thanks for the great call! The walkthrough…','Please review the attached proposal for a…','We’re looking to better understand your…','As we approach renewal, could we align on…','Could you share more details on your…'][i],15,400,M)
})
txt(862,254,'Partnership discussion',24,650);ico(863,271,'mail');txt(894,288,'Northvale Pharma',16,630);txt(1060,288,'Today, 10:24 AM',14,400,M);
['star','clock-3','ellipsis'].forEach((s,i)=>ico(1297+i*53,256,s));rect(861,313,587,204,'url(#card)');
['Hi team,','We’d like to explore a partnership with Chroniq OS to','support our commercial operations. Could we schedule a time next','week to discuss the scope and next steps?','','Best regards,','The Northvale Pharma Team'].forEach((s,i)=>txt(887,349+i*24,s,17));
rect(861,534,587,256,'url(#wash)');ico(882,550,'sparkles',21,B);txt(911,568,'AI Proposed Reply',19,650);rect(880,585,551,132,'#1d283b',11,'#485672');
['Hi team,','Thanks for reaching out. We’d be happy to schedule a discussion to','explore the potential partnership. Are you available for a 30-minute call','next Tuesday or Wednesday?'].forEach((s,i)=>txt(899,617+i*26,s,15));btn(880,731,133,41,'Use Reply',true,'send');btn(1027,731,101,41,'Edit',false,'square-pen');btn(1145,731,156,41,'Regenerate',false,'rotate-ccw');rect(861,820,587,79,'url(#card)');txt(880,851,'Write a reply…',16,400,M);ico(1398,836,'paperclip');save('unified-inbox');
base('Analytics','Analytics',[...main.slice(0,5),main[8],['Proposals','file-text'],main[10],['Analytics','chart-column'],main[13]],48)
txt(344,191,'Analytics',32,650);txt(511,186,'Demo workspace (sample data)',17,420,M);btn(945,155,517,45,'Today         This week        This month         Last month         Custom')
;['Pipeline value (demo)','Active opportunities (demo)','Win rate (demo)'].forEach((s,i)=>{const x=343+i*378;rect(x,227,363,116,'url(#base)');txt(x+23,253,s,16,450,M);txt(x+23,294,['$480,000','137','28%'][i],32,680);txt(x+23,323,['+12%','+9%','+4 pp'][i],17,550,G);txt(x+95,323,'vs. previous period',16,420,M)});
rect(343,366,620,320,'url(#base)');ico(362,379,'chart-spline',26,B);txt(400,399,'Pipeline trend (demo)',20,600);txt(398,423,'Total pipeline value over time',15,400,M);
for(let i=0;i<6;i++){let y=453+i*37;line(415,y,927,y);txt(399,y+5,'$'+(5-i)*100+'K',14,400,M,'end');mid(415+i*102,662,['Jul','Aug','Sep','Oct','Nov','Dec'][i],14,400,M)}
curve(415,453,511,185,[35,40,54,58,74,96],'#0091ff',true,true);
rect(986,366,479,320,'url(#base)');ico(1007,384,'funnel',24,B);txt(1048,399,'Acquisition funnel (demo)',20,650);txt(1048,425,'Outreach to opportunities.',15,420,M);
['Outreach sent','Engaged','Qualified','Proposal sent','Closed (won)'].forEach((s,i)=>{const w=[269,108,45,23,10][i];txt(1020,470+i*39,s,15,400,M);rect(1128,453+i*39,w,22,'url(#sky)',4,'none');txt(1136+w,469+i*39,['3,000','1,200','420','180','54'][i],15,600)});
ico(345,711,'clipboard-list',26,B);txt(387,731,'Next actions (demo)',20,650);txt(385,751,'Recommended priorities based on the current pipeline.',15,400,M)
rect(344,764,1120,148,'url(#base)');
;['Follow up on 12 engaged opportunities','Send proposals for 4 qualified opportunities','Schedule discovery calls with 6 new leads'].forEach((t,i)=>{let y=789+i*49;circle(373,y,11,'none',M);txt(409,y+6,t,17,600);rect(1365,y-15,83,29,i?'#433619':'#452527',15,'none');mid(1407,y+4,i?'Medium':'High',13,520,i?'#f2c054':'#ff8278');if(i<2)line(354,y+25,1452,y+25)});save('business-analytics');
function mic(x,y,r){
 circle(x,y,r*1.7,'url(#glow)','none');circle(x,y,r,'url(#sphere)','#9ffaff',2.5);circle(x,y,r*.91,'none','#73d5ff',1);ico(x-r*.34,y-r*.34,'mic',r*.68,W)
}
function wave(x,y,size){for(let j=-12;j<=12;j++){const h=(.2+Math.abs(Math.cos(j*.66)))*size*(13-Math.abs(j))/13;rect(x+j*size*.57,y-h/2,size*.17,h,B,2,'none')}}
function assistant(){
 start('rotate(-1.2 1120 518)');frame(743,260,744,504,36);['Meeting summary','Next steps','Draft follow-up'].forEach((t,i)=>{let y=420+i*108;rect(833,y,619,88,'url(#chip)');ico(870,y+26,['file-text','square-check','mail'][i],36,B);txt(928,y+55,t,26,600);ico(1402,y+29,'chevron-right',32)});rect(826,300,632,93,'url(#card)');ico(841,332,'video',32,B);txt(891,356,'Meeting summary',24,650);ico(1136,329,'play',30);wave(1273,345,15);txt(1392,352,'12:34',19,420,M);end()
 frame(140,98,673,842,44);rect(149,106,655,824,'url(#card)',36);rect(177,130,53,53,'url(#sky)');ico(189,140,'sparkles',31,W);txt(250,166,'Chroniq Assistant',28,630);['phone-call','messages-square','rotate-ccw','x'].forEach((a,i)=>ico(536+i*75,139,a,30));line(145,200,807,200);mic(474,391,112);mid(475,568,'Listening…',38,600);wave(475,623,24);btn(187,675,580,85,'Summarize my upcoming meetings',false,'messages-square',25);line(145,814,807,814);btn(165,841,164,65,'Mute',false,'mic',22);btn(341,841,179,65,'Voice',false,'list-filter',22);rect(597,841,192,65,'#ee333b',34,'#ff857d');ico(634,859,'phone-call',28,W);txt(677,882,'End Call',22,600)
}
assistant();save('chroniq-assistant');
start('matrix(1 .016 0 1 0 0)');frame(42,53,1040,775,39);mark(87,95);rect(298,88,765,65,'url(#chip)');ico(324,104,'layout-dashboard',31);txt(368,127,'Overview',26,600);btn(862,100,192,39,'Demo workspace',false,'layers');
['layout-dashboard','mail','messages-square','square-check','users','calendar-days','video','columns-3','send','megaphone','settings'].forEach((n,i)=>ico(95,186+i*56,n,26,i?M:B));
rect(174,171,856,136,'url(#card)');['Finalize growth proposal','Follow up on partner discussion'].forEach((s,i)=>{circle(212,204+i*66,11,P,M);txt(249,207+i*66,s,18,550);rect(247,219+i*66,206,7,'#555b69',4);txt(949,211+i*66,i?'Tomorrow':'Today',14,450,B)});
rect(174,330,421,211,'url(#card)');ico(200,348,'chart-spline',24,B);txt(234,366,'Growth Trend',18,600);txt(486,365,'6 months',15,400,M);curve(199,394,375,108,[0,2,4,24,21,92],'#36abff',true);['Jul','Aug','Sep','Oct','Nov','Dec'].forEach((m,i)=>txt(198+i*69,524,m,14,400,M));
['Active Pipeline','Nurture Pulse'].forEach((s,i)=>{const x=611+214*i;rect(x,329,205,169,'url(#card)');ico(x+20,347,i?'users':'layers',22,i?G:B);txt(x+53,365,s,16,580);txt(x+25,426,i?'8':'42',35,650);txt(x+26,450,i?'Active relationships':'Open opportunities',16,400,M);rect(x+24,467,150,10,'#2c3646',6);rect(x+24,467,i?80:113,10,'url(#sky)',6)});
['Sales Insights','Meeting Recordings'].forEach((s,i)=>{const x=175+i*405;rect(x,558,389,231,'url(#card)');ico(x+24,576,i?'video':'sparkles',23,B);txt(x+59,595,s,18,640);for(let j=0;j<3;j++){ico(x+28,634+54*j,i?'play':'zap');rect(x+74,627+54*j,220-j*19,7,'#6a7183',3);rect(x+74,645+54*j,131,6,'#494e59',3)}});end()
start('rotate(-1.6 1275 450)');frame(1045,244,456,410,30);ico(1071,270,'calendar-days',25);txt(1105,291,'Calendar',22,600);btn(1381,264,95,34,'Week   ⌄');
;['Mon','Tue','Wed','Thu','Fri'].forEach((d,i)=>{const x=1120+i*72;line(x,351,x,626);mid(x+35,342,d,15,470);line(1119,353+i*54,1480,353+i*54);txt(1065,381+i*54,['10 AM','11 AM','12 PM','1 PM','2 PM'][i],13,400,M);rect(x+3,354+[3,1,2,1.4,3.2][i]*55,66,32,'#065fd3',7,B);rect(x+11,365+[3,1,2,1.4,3.2][i]*55,46,6,'#87bdff',3)});end()
frame(812,601,400,355,27);ico(840,625,'sparkles',24,B);txt(879,647,'Chroniq Assistant',21,600);ico(1164,623,'x');mic(1009,758,67);mid(1009,860,'Listening',24,590);wave(1009,905,19);save('chroniq-os-dashboard');
