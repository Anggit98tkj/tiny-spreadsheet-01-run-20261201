import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const Y='TRUE',N='FALSE';
const NT=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const EP=Date.UTC(1899,11,30);
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let NM;
function ps(s){
let t=[],a=0,m;NM=[];
while(a<s.length){
TK.lastIndex=a;m=TK.exec(s);
if(!m)break;
a=TK.lastIndex;t.push(m)}
let i=0;
const io=v=>t[i]&&t[i][5]==v;
const ex=v=>{if(!io(v))throw 0;i++};
const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{
let x=t[i++];
if(!x)throw 0;
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let[p,q]=x[3].replaceAll('$','').split(':'),A=co(p),B=co(q||p),n=q?['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]:['r',A[0],A[1]];NM.push(n);return n}
if(x[4]){let w=x[4].toUpperCase();if(io('(')){i++;let a=[];if(!io(')'))do{a.push(cm())}while(io(',')&&i++);ex(')');return['f',w,a]}if(w==Y||w==N)return['l',w==Y];return['n',w]}
if(x[5]=='('){let e=cm();ex(')');return e}
throw 0};
const un=()=>io('-')||io('+')?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;io('%');i++)a=['p',a];return a};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'<=>=<>');
let r=cm();
if(t[i])throw 0;
return r}
function wb(txt){
const cl=[],at=[];
for(const ln of txt.split('\n')){
if(!ln)continue;
const p=ln.split('\t'),s=p[1],c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),f=s[0]=='=';
const x={c,r,ref:p[0],f,a:f?ps(s.slice(1)):null,nm:NM,v:f?undefined:s[0]=="'"?s.slice(1):s==Y?!0:s==N?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s};
at[r*32+c]=x;if(f)cl.push(x)}
for(const f of cl){
const o=new Set();
for(const n of f.nm){if(n[0]=='r'){const g=at[n[2]*32+n[1]];g&&g.f&&o.add(g)}else for(const g of cl)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}
f.dp=[...o]}
for(const f of cl){const s=[f];const vs=v=>v==f||!s.includes(v)&&(s.push(v),v.dp.some(vs));if(f.dp.some(vs))f.ci=1}
const fin=x=>isFinite(x)?x:E[5];
const rs=v=>v??0;
const get=(c,r)=>{const x=at[r*32+c];return!x?null:!x.f?x.v:x.ci?E[6]:x.v??=rs(ev(x.a))};
const tN=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(v&&v.e)return v;if(typeof v=='boolean')return+v;const m=NT.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E[1]};
const tT=v=>{if(typeof v=='string')return v;if(v==null)return '';if(v&&v.e)return v;if(typeof v=='boolean')return v?Y:N;return ''+(+v.toPrecision(15))};
const tB=v=>{if(typeof v=='boolean')return v;if(v&&v.e)return v;if(v==null)return!1;if(typeof v=='number')return v!=0;return{TRUE:!0,FALSE:!1}[v.toUpperCase()]??E[1]};
const rk=v=>({n:0,s:1,b:2})[(typeof v)[0]];
const z=(a,b)=>a??(typeof b=='number'?0:typeof b=='string'?'':!1);
const ord=(a,b)=>{a=z(a,b);b=z(b,a);
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}
return a<b?-1:a>b?1:0};
const st=(a,b)=>a!=null&&b!=null&&!(a&&a.e)&&!(b&&b.e)&&rk(a)==rk(b);
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const cg=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nb=a=>{let o=[];for(const n of a){let q=rc(n);if(q)for(const v of cg(q)){if(v&&v.e)return v;typeof v=='number'&&o.push(v)}else{let v=tN(ev(n));if(v&&v.e)return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(!st(x,v))continue;let o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const W=n=>{let v=tN(ev(n));return v&&v.e?v:Math.trunc(v)};
const ck=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!ck(a,1,2))return E[1];let t=tT(ev(a[0]));if(t&&t.e)return t;let n=a.length==2?W(a[1]):1;if(n&&n.e)return n;if(n<0)return E[1];return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ck(a,1,1))return E[1];let n=tN(ev(a[0]));if(n&&n.e)return n;n-=n%1;if(!(n>=61&&n<=2958465))return E[5];let d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,f)=>{let x=nb(a);return x&&x.e?x:f(x)};
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E[0]),
MIN:a=>ag(a,x=>x.length?x.reduce((m,y)=>y<m?y:m):0),
MAX:a=>ag(a,x=>x.length?x.reduce((m,y)=>y>m?y:m):0),
COUNT:a=>{let n=0;for(const x of a){let q=rc(x);if(q){for(const v of cg(q))typeof v=='number'&&n++}else{let v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!(tN(v)&&tN(v).e))n++}}return n},
IF:a=>{if(!ck(a,2,3))return E[1];let c=tB(ev(a[0]));if(c&&c.e)return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{if(!ck(a,3,4))return E[1];let v=ev(a[0]);if(v&&v.e)return v;if(v==null)return E[4];let q=rc(a[1]);if(!q)return E[1];let c=W(a[2]);if(c&&c.e)return c;let p=a.length==4?tB(ev(a[3])):!0;if(p&&p.e)return p;if(c<1)return E[1];if(c>q[2]-q[0]+1)return E[2];let k=lk(v,cg([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E[4];return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ck(a,2,3))return E[1];let q=rc(a[0]);if(!q)return E[1];let r=W(a[1]);if(r&&r.e)return r;let c=1;if(a.length==3){c=W(a[2]);if(c&&c.e)return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E[1];if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E[2];return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ck(a,2,3))return E[1];let v=ev(a[0]);if(v&&v.e)return v;if(v==null)return E[4];let q=rc(a[1]);if(!q)return E[1];let t=1;if(a.length==3){t=W(a[2]);if(t&&t.e)return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E[4];let k=lk(v,cg(q),t);return k<0?E[4]:k+1},
CONCAT:a=>{let s='';for(const x of a){let q=rc(x);for(const v of q?cg(q):[ev(x)]){let t=tT(v);if(t&&t.e)return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(!ck(a,1,1))return E[1];let t=tT(ev(a[0]));return t&&t.e?t:t.length},
DATE:a=>{if(!ck(a,3,3))return E[1];let p=a.map(W);for(const v of p)if(v&&v.e)return v;if(p[0]<1900||p[0]>9999)return E[5];let s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:E[5]},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){
switch(n[0]){
case 'l':return n[1];
case 'r':return get(n[1],n[2]);
case 'g':return E[1];
case 'n':return E[3];
case 'u':{let v=ev(n[2]),x=n[1]=='+'?v:tN(v);return n[1]=='+'||x&&x.e?x:-x||0}
case 'p':{let x=tN(ev(n[1]));return x&&x.e?x:x/100}
case 'f':return(FN[n[1]]||(()=>E[3]))(n[2]);
case 'b':return B(n[1],ev(n[2]),ev(n[3]))}}
function B(o,a,b){
if(o=='&'){let s=tT(a);if(s&&s.e)return s;let t=tT(b);return t&&t.e?t:s+t}
if('<=>=<>'.includes(o)){if(a&&a.e)return a;if(b&&b.e)return b;let c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:(o[0]=='<'?-c:c)>=(o[1]=='='?0:1)}
let x=tN(a);if(x&&x.e)return x;let y=tN(b);if(y&&y.e)return y;
if(o=='^'){if(x==0&&y==0)return E[5];if(x==0&&y<0)return E[0];let p=Math.pow(x,y);return p!=p?E[5]:fin(p)}
return o=='/'?y==0?E[0]:fin(x/y):fin(o=='+'?x+y:o=='-'?x-y:x*y)}
const fm=v=>v?.e??(v===true?Y:v===false?N:typeof v=='string'?JSON.stringify(v):''+(v??0));
return cl.map(x=>x.ref+'\t'+fm(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){
const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
let out;
try{out=wb(t)}catch(e){out=t.split('\n').filter(l=>l.includes('=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',out)}
