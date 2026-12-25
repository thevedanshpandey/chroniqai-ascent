// Resolution-independent product plates based on the provided transparent dashboard screenshots.
// Rebuild with node enterprise.cjs. All coordinates are in the 1536 x 1024 reference space.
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

// Sample monthly departmental reports for the enterprise tour.
const reports=[
 ['Overview','layout-dashboard','Company overview',
 'Revenue|$12.84M|+14.2%;Orders shipped|18,426|+8.5%;On-time delivery|96.8%|+2.1 pts',
 'Monthly revenue','$15M',[6.4,7.9,7.6,9.9,10.7,11.24,12.84],15,
 'Revenue by region','West|$4.80M|48;North|$3.42M|34;South|$2.98M|30;East|$1.64M|16',
 'Needs attention','Priority|Owner|Due|Status','Release supplier payments|Finance|Today|Pending;Confirm West region forecast|Sales|Today|In review;Approve new warehouse shifts|Operations|Tomorrow|Scheduled'],
 ['Sales','chart-no-axes-combined','Sales performance',
 'Open pipeline|$38.4M|+18.5%;Active deals|642|+64;Win rate|31.6%|+3.2 pts',
 'Pipeline value','$40M',[21,24,28,27,29,32.4,38.4],40,
 'Pipeline by stage','Discovery|$15.6M|156;Qualified|$11.8M|118;Proposal|$7.2M|72;Negotiation|$3.8M|38',
 'Key accounts','Account|Deal value|Owner|Stage','Northbridge Industries|$1,240,000|Sam Roy|Negotiation;Atlas Distribution|$860,000|Jia Lee|Proposal;Vertex Retail Group|$720,000|Maya Shah|Qualified'],
 ['Marketing','megaphone','Campaign performance',
 'Inbound leads|8,420|+21.8%;Qualified meetings|1,284|+16.9%;Cost per lead|$42|−8.7%',
 'Meetings booked','1,500',[520,760,680,856,960,1098,1284],1500,
 'Meetings by channel','Paid search|492|492;Email|376|376;LinkedIn|254|254;WhatsApp|162|162',
 'Campaigns','Campaign|Leads|Meetings|Status','Enterprise search|2,840|492|Running;Distributor outreach|2,160|376|Running;Retail leaders|1,920|254|Review'],
 ['Finance','wallet','Finance overview',
 'Cash balance|$8.62M|+11.4%;Receivables|$2.36M|−5.8%;Operating margin|24.6%|+1.3 pts',
 'Cash balance','$10M',[4.6,6.2,5.1,7.4,6.8,7.74,8.62],10,
 'Receivables by age','Current|$1.35M|135;1–30 days|$620K|62;31–60 days|$275K|27.5;61+ days|$115K|11.5',
 'Invoice tracker','Customer|Invoice|Balance|Status','Evergreen Logistics|INV-8402|$115,000|Overdue;Oakridge Supply|INV-8460|$86,500|Due today;Crest Retail|INV-8467|$62,800|Paid'],
 ['Inventory','layers','Inventory control',
 'Stock value|$18.42M|+4.2%;Units on hand|284,620|+6.4%;Order fill rate|98.2%|+1.6 pts',
 'Units in stock','300K',[188,230,205,264,241,267,284.62],300,
 'Stock by warehouse','Pune|98,200|98200;Chennai|82,640|82640;Noida|64,500|64500;Surat|39,280|39280',
 'Reorder queue','Item|Warehouse|On hand|Status','Drive motors|Pune|48 units|Critical;Control boards|Chennai|72 units|Low stock;Sensor kits|Noida|84 units|Low stock'],
 ['Hiring','briefcase-business','Hiring pipeline',
 'Open positions|86|+12;Active candidates|1,248|+18.3%;Hires this month|48|+20.0%',
 'New hires','60',[18,32,27,44,36,40,48],60,
 'Candidates by stage','Screening|682|682;Assessment|326|326;Interviews|184|184;Offers|56|56',
 'Priority roles','Position|Location|Openings|Next step','Plant manager|Pune|2|Shortlist;Account director|Mumbai|3|Interview;Finance lead|Bengaluru|1|Make offer'],
 ['Operations','workflow','Operations overview',
 'Orders shipped|18,426|+8.5%;On-time delivery|96.8%|+2.1 pts;Cycle time|3.2 days|−0.6 days',
 'Orders shipped','20K',[10.4,12.6,11.2,14.9,16.8,16.98,18.426],20,
 'Orders by site','Pune|6,140|6140;Chennai|5,026|5026;Noida|4,120|4120;Surat|3,140|3140',
 'Production schedule','Work order|Site|Deadline|Status','WO-4852   ·   Assembly|Pune|Today|Delayed;WO-4863   ·   Quality check|Chennai|Tomorrow|Review;WO-4890   ·   Dispatch|Surat|Friday|On track']
];
const fields=s=>s.split(';').map(t=>t.split('|'));
function stats(x,y,w,metric,mini){
 const [name,num,rate]=metric;
 rect(x,y,w,mini?116:136,'url(#card)',16);
 txt(x+20,y+33,name,mini?18:21,460,M);
 txt(x+20,y+(mini?70:79),num,mini?32:39,650);
 txt(x+20,y+(mini?99:112),rate,mini?17:19,550,G);
 if(!mini)txt(x+132,y+112,'vs last month',18,400,M)
}
function trend(x,y,w,report,bars){
 const [title,limit,values,max]=report.slice(4,8)
 rect(x,y,w,351,'url(#card)',16);
 ico(x+23,y+21,bars?'chart-column':'chart-spline',26,B);txt(x+62,y+43,title,24,600);
 const pts=values.map((v,j)=>[x+95+(w-144)*j/6,y+287-v*211/max]);
 for(let i=0;i<5;i++){
 const yy=y+287-i*52.75;
 line(x+73,yy,x+w-23,yy,'#303643');
 txt(x+63,yy+6,limit.replace(/[\d,]+/,Number((max*i/4).toFixed(2)).toLocaleString('en-US')),16,450,M,'end')
 }
 add(`<style>
 @media(prefers-reduced-motion:no-preference){
 @keyframes growY{from{transform:scaleY(.035)}}
 @keyframes growX{from{transform:scaleX(.04)}}
 @keyframes plot{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -5% 0 0)}}
 .columns,.ranking,.linePlot{transform-box:fill-box;animation:.72s cubic-bezier(.2,.75,.2,1) both}
 .columns{transform-origin:center bottom;animation-name:growY}
 .ranking{transform-origin:left;animation-name:growX}
 .linePlot{animation-name:plot;animation-duration:.95s}
 }</style>`);
 let d='M'+pts[0].join(' ');
 pts.forEach(([a,b],j)=>{
 if(j){const [u,v]=pts[j-1],c=(u+a)/2;d+=' C'+[c,v,c,b,a,b].join(' ')}
 mid(a,y+321,['Jun','Jul','Aug','Sep','Oct','Nov','Dec'][j],17,400,M);
 if(bars){add(`<g class="columns" style="animation-delay:${j*46}ms">`);rect(a-21,b,42,y+287-b,j===6?'url(#sky)':'#1467bd',6,'none');end()}
 })
 if(!bars){add('<g class="linePlot">');
 path(d+'V'+(y+287)+'H'+(x+95)+'Z','none',0,'url(#area)');path(d,'#148dff',4);
 pts.forEach(([a,b])=>circle(a,b,5,W,'#0084ff',3));end()
 }
}
function distribution(x,y,w,r){
 rect(x,y,w,351,'url(#card)',16);txt(x+25,y+43,r[8],23,600);
 const parts=fields(r[9]);
 parts.forEach(([name,val,num],j)=>{
 const yy=y+88+j*66;
 txt(x+25,yy,name,19,470,M);txt(x+w-25,yy,val,19,570,W,'end');
 rect(x+25,yy+15,w-50,11,'#292f3a',6,'none');add(`<g class="ranking" style="animation-delay:${90+j*52}ms">`);rect(x+25,yy+15,(w-50)*num/parts[0][2],11,['#0882ff','#24a9fb','#5f95ff','#8f91fb'][j],6,'none');end()
 })
}
reports.forEach((r,i)=>{
 const [name,sym,title,metrics]=r;
 const file='team-'+name.toLowerCase();
 frame(12,12,1512,1000);
 rect(24,24,263,976,'url(#card)',17);mark(45,46,true);line(24,103,287,103);
 txt(46,150,'Demo workspace',19,500,M);ico(242,133,'chevron-down');
 reports.forEach(([n,icon],j)=>{
 const y=177+56*j;if(j===i)rect(36,y,239,49,'#103358',11,'#174c78');
 ico(54,y+13,icon,23,i===j?B:M);txt(92,y+32,n,20,500,i===j?B:W);
 })
 line(41,588,269,588);txt(47,633,'Workspace',18,500,M);
 ;[['Inbox','mail'],['Calendar','calendar-days'],['AI assistant','sparkles'],['Integrations','plug'],['Settings','settings']].forEach(([n,ic],j)=>{ico(54,662+53*j,ic,23);txt(92,681+53*j,n,20,450)});
 btn(43,940,225,42,'Dark mode',false,'moon',17)
 rect(309,25,1194,64,'url(#card)',17);
 txt(333,65,'Demo workspace    /',19,450,M);txt(534,65,name,19,600);
 btn(1052,36,301,42,'Search workspace…',false,'search',17);ico(1384,44,'bell',25);circle(1405,46,4,B);ico(1443,40,'circle-user-round',33);
 txt(310,151,title,38,650);txt(1103,148,'Sample data',18,450,M);btn(1248,114,255,47,'This month',false,'calendar-days',19);
 fields(metrics).forEach((k,j)=>stats(310+403*j,184,386,k,false));
 trend(310,340,676,r,i%2===1||i===4);distribution(1006,340,496,r);
 rect(310,711,1192,280,'url(#card)',16);
 ico(335,732,'clipboard-list',25,B);txt(375,752,r[10],24,620);
 const cols=[338,769,1050,1304];r[11].split('|').forEach((n,k)=>txt(cols[k],797,n,18,500,M));
 fields(r[12]).forEach((row,j)=>{
 const y=843+57*j;line(332,y-31,1477,y-31);
 row.forEach((n,k)=>{
 if(k<3)txt(cols[k],y+5,n,19,k===0?540:450,k===0?W:M);
 else {const shade=[['#492a27','#ffac82'],['#122d4c','#76baff'],['#13372e',G]][j];rect(1282,y-19,164,37,shade[0],18,'none');mid(1364,y+5,n,17,540,shade[1])}
 })
 })
 save(file);
 // Phone layouts use a dedicated vector composition. Enlarge opens the complete report.
 frame(6,6,656,710);mark(24,25,true);
 txt(631,52,name,26,600,W,'end');
 fields(metrics).forEach((k,j)=>stats(23+211*j,83,201,k,true));
 trend(23,215,621,r,i%2===1||i===4);
 rect(23,582,621,114,'url(#card)',15);
 txt(44,619,r[10],23,600);const first=fields(r[12])[0];
 txt(44,663,first[0],21,480,M);txt(612,663,first[3],20,600,B,'end')
 save(file+'-mobile')
 const p='dist/assets/screens/'+file+'-mobile.svg';
 fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace('4608" height="3072" viewBox="0 0 1536 1024','2004" height="2166" viewBox="0 0 668 722'))
})
