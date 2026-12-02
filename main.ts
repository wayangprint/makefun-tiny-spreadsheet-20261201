import{mkdirSync as M,readdirSync as R,readFileSync as F,writeFileSync as W}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,H,N,A,T,Y,K]=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?','#CIRC!'].map(c=>({e:c}));
const j=v=>!!v?.e;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),]))/g;
const at=s=>[s.charCodeAt(0)&31,+s.slice(1)];
function parse(s){const t=[...s.matchAll(TK)];let i=0;
const o=v=>t[i]?.[5]==v;
const prim=()=>{const u=t[i++];
if(u[1]||u[2])return['l',u[1]?+u[1]:u[2].slice(1,-1).replace(/""/g,'"')];
if(u[3]){const p=u[3].replace(/\$/g,'').split(':'),B=at(p[0]),C=at(p[1]||p[0]);return['g',[Math.min(B[0],C[0]),Math.min(B[1],C[1]),Math.max(B[0],C[0]),Math.max(B[1],C[1])],p.length>1];}
if(u[4]){const w=u[4].toUpperCase();
if(o('(')){i++;const a=[];for(;!o(')');){a.push(pr(0));if(!o(','))break;i++;}i++;return['f',w,a];}
if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['n',w];}
const e=pr(0);i++;return e;};
const pr=l=>{let a=l<5?pr(l+1):o('-')||o('+')?['u',t[i++][5],pr(5)]:prim();while(l==5&&o('%')){i++;a=['p',a];}while(l<5&&t[i]&&['<>=<=','&','+-','*/','^'][l].includes(t[i][5]))a=['b',t[i++][5],a,pr(l+1)];return a;};
return pr(0);}
function wb(text){const cs={},od=[],fs=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,r]=at(f),x={c,r,n:f};
if(s[0]=='='){x.a=parse(s.slice(1));x.f=1;od.push(x),fs.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs[r*32+c]=x;}
function w(n,a){if(n[0]=='g')return a.push(n[1]);for(const y of n)if(Array.isArray(y))w(y,a);}
for(const x of fs){const rs=[];w(x.a,rs);x.d=[];for(const q of rs)for(const g of fs)if(!(g.c<q[0]|g.c>q[2]|g.r<q[1]|g.r>q[3]))x.d.push(g);}
const ci=new Set();
for(const x of fs){const s=new Set([x]),r=v=>{for(const z of v.d)if(z==x)ci.add(x);else if(!s.has(z))s.add(z),r(z);};r(x);}
const NT=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?) *(%?) *$/i;
const nn=v=>typeof v=='number';
const ns=v=>typeof v=='string';
const nb=v=>typeof v=='boolean';
const rk=v=>nn(v)?0:ns(v)?1:2;
const fin=x=>isFinite(x)?x:N;
const wh=v=>j(v)?v:Math.trunc(v);
const rc=n=>n[0]=='g'?n[1]:null;
const ck=(a,l,h)=>a.length<l||a.length>h;
const wn=a=>wh(tn(ev(a)));
function tn(v){if(nn(v))return v;if(v==null)return 0;if(j(v))return v;if(nb(v))return v?1:0;const m=NT.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V;}
function tx(v){if(ns(v))return v;if(v==null)return'';if(j(v))return v;if(nb(v))return v?'TRUE':'FALSE';return v==0?'0':String(+v.toPrecision(15));}
function tb(v){if(nb(v))return v;if(j(v))return v;if(v==null)return false;if(nn(v))return v!=0;return{TRUE:1,FALSE:0}[v.toUpperCase()]??V;}
function ord(a,b){if(a==null)a=nn(b)?0:ns(b)?'':false;else if(b==null)b=nn(a)?0:ns(a)?'':false;
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0;}
return a<b?-1:a>b?1:0;}
function co(q,f){const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=(f?q[0]:q[2]);c++)o.push(get(c,r));return o;}
function nm(a){const o=[];for(const x of a){const q=rc(x);if(q!=null){for(const v of co(q)){if(j(v))return v;if(nn(v))o.push(v);}}else{const v=tn(ev(x));if(j(v))return v;o.push(v);}}return o;}
function lk(v,l,t,f=-1){for(let k=0;k<l.length;k++){const x=l[k];if(x==null||j(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;}
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?V:get(n[1][0],n[1][1]);
if(k=='n')return Y;
if(k=='u'){const v=ev(n[2]),x=tn(v);return n[1]=='+'?v:j(x)?x:x==0?0:-x;}
if(k=='p'){const x=tn(ev(n[1]));return j(x)?x:x/100;}
if(k=='f'){const f=F[n[1]];return f?f(n[2]):Y;}
const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op=='&'){const s=tx(a);if(j(s))return s;const t=tx(b);return j(t)?t:s+t;}
if('<=>'.includes(op[0])){if(j(a))return a;if(j(b))return b;const o=ord(a,b);return o?op[0]==(o<0?'<':'>')||op=='<>' : op.endsWith('=');}
const x=tn(a);if(j(x))return x;const y=tn(b);if(j(y))return y;
if(op=='/')return y==0?H:fin(x/y);
if(op=='^'){if(x==0&&y==0)return N;if(x==0&&y<0)return H;const p=x**y;return p!=p?N:fin(p);}
return fin({'+':x+y,'-':x-y,'*':x*y}[op]);}
function get(c,r){const x=cs[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return K;x.v??=ev(x.a)??0;return x.v;}
function sd(a,l){if(ck(a,1,2))return V;const t=tx(ev(a[0]));if(j(t))return t;const n=a.length==2?wn(a[1]):1;if(j(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(ck(a,1,1))return V;let n=tn(ev(a[0]));if(j(n))return n;n=Math.floor(n);if(n<61|n>2958465)return N;const d=new Date((n-25569)*864e5);return+d.toJSON().slice(0,10).split('-')[k];}
const A2=(a,f)=>{const x=nm(a);return j(x)?x:f(x);};
const F={
SUM:a=>A2(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>A2(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):H),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!=null){for(const v of co(q))n+=nn(v);continue;}const v=ev(x);n+=nn(v)||nb(v)||ns(v)&&!j(tn(v));}return n;},
IF:a=>{if(ck(a,2,3))return V;const c=tb(ev(a[0]));if(j(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(ck(a,3,4))return V;const v=ev(a[0]);if(j(v))return v;if(v==null)return A;const q=rc(a[1]);if(q==null)return V;const c=wn(a[2]);if(j(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(j(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return T;const k=lk(v,co(q,1),p?1:0);return k<0?A:get(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(ck(a,2,3))return V;const q=rc(a[0]);if(q==null)return V;let r=wn(a[1]);if(j(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(j(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return T;return get(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(ck(a,2,3))return V;const v=ev(a[0]);if(j(v))return v;if(v==null)return A;const q=rc(a[1]);if(q==null)return V;let t=1;if(a.length==3){t=wn(a[2]);if(j(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,co(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!=null?co(q):[ev(x)]){const t=tx(v);if(j(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=tx(ev(a[0]));return j(t)?t:t.length;},
DATE:a=>{if(ck(a,3,3))return V;const p=a.map(wn);if(p.some(j))return p.find(j);if(p[0]<1900|p[0]>9999)return N;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61|s>2958465|s!=s?N:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),};
const fm=v=>ns(v)?JSON.stringify(v):nb(v)?(v?'TRUE':'FALSE'):j(v)?v.e:String(v+0);
return od.map(x=>x.n+'\t'+fm(get(x.c,x.r))+'\n').join('');}
for(const id of R(I).sort()){const p=O+'/'+id,q=I+'/'+id;M(p,{recursive:true});W(p+'/values.txt',wb(F(q+'/workbook.txt')+''));}
