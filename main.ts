import f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),J=v=>v&&typeof v=='object'&&typeof v.e=='string',TH=e=>{throw e};
const e0=E('#DIV/0!'),e1=E('#VALUE!'),e2=E('#REF!'),e3=E('#NAME?'),e4=E('#N/A'),e5=E('#NUM!'),e6=E('#CIRC!');
const F=Math.floor,TR=Math.trunc,P=-25569;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let _m,_u;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?(v?1:0):(_m=NR.exec(v))?_m[2]?+_m[1]/100:+_m[1]:TH(e1);
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(_u=v.toUpperCase())=='TRUE'?true:_u=='FALSE'?false:TH(e1);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O2=(a,b)=>{a=a??(R(b)==0?0:R(b)==1?'':false);b=b??(R(a)==0?0:R(a)==1?'':false);let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){let s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:s>t?1:0}return a<b?-1:a>b?1:0};
const ST=(a,b)=>a!==null&&b!==null&&!J(a)&&!J(b)&&R(a)==R(b);
const Z=v=>typeof v=='number';
const G=x=>isFinite(x)?x:TH(e5);
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){let t=[],m,i=0;for(K.lastIndex=0;m=K.exec(s);)t.push(m);
const op=v=>t[i]?.[5]==v;
const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{let x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){let[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return x[3].includes(':')?['R',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1],p[0],p[1]]}
if(x[4]){let w=x[4].toUpperCase(),g=[];if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!op(')');op(',')&&i++)g.push(cm());i++;return['f',w,g]}
let e=cm();i++;return e};
const up=()=>{let a=(op('-')||op('+'))?['n',t[i++][5],up()]:pr();for(;op('%');i++)a=['p',a];return a};
const cm=bn(bn(bn(bn(bn(up,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return cm()}
function wb(txt){
let M={},od=[];
for(let l of txt.split('\n')){if(!l)continue;let[rf,s]=l.split('\t'),c=at(rf),k=c[1]*32+c[0],x={};
if(s[0]=='='){x.a=ps(s.slice(1));x.f=1;od.push([rf,k]);let j=JSON.stringify(x.a);for(let m of j.matchAll(/"R",(\d+),(\d+),(\d+),(\d+)/g))if(c[0]>=m[1]&&c[0]<=m[3]&&c[1]>=m[2]&&c[1]<=m[4])x.u=1;if(j.includes('"r",'+c[0]+','+c[1]+','+c[0]+','+c[1]))x.u=1}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[k]=x}
const gv=(c,r)=>{let x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.u)return e6;if(x.v!==undefined)return x.v;x.u=1;try{x.v=ev(x.a)??0}catch(e){x.v=e}x.u=0;return x.v};
const T2=(c,r)=>{let v=gv(c,r);if(J(v))throw v;return v};
const Q=n=>n[0]=='r'||n[0]=='R'?n.slice(1):null;
const AA=(q,t)=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(t?T2(c,r):gv(c,r));return o};
const U=a=>{let o=[];for(let n of a){let q=Q(n);if(q){for(let v of AA(q,1))if(Z(v))o.push(v)}else o.push(N(ev(n)))}return o};
const L=(v,l,t)=>{let g=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!ST(x,v))continue;let o=O2(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)g=k;else return g}return g};
const AC=(a,l,h)=>a.length<l||a.length>h;
const WN=(a,i)=>TR(N(ev(a[i])));
const SM=a=>{let x=U(a),s=0;for(let v of x)s+=v;return[s,x.length]};
const EX=(a,h)=>{let x=U(a),m=x.length?x[0]:0;for(let v of x)if(h?v>m:v<m)m=v;return m};
const H=(a,k)=>{if(AC(a,1,1))throw e1;let n=F(N(ev(a[0])));if(n<61||n>2958465)throw e5;let w=new Date((n+P)*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][k]};
const S2=(a,l)=>{if(AC(a,1,2))throw e1;let t=T(ev(a[0]));let n=a.length==2?WN(a,1):1;if(n<0)throw e1;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const Fn={
SUM:a=>G(SM(a)[0]),
AVERAGE:a=>{let y=SM(a);if(!y[1])throw e0;return G(y[0]/y[1])},
MIN:a=>EX(a,0),MAX:a=>EX(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);if(q){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)if(Z(gv(c,r)))n++;continue}let v;try{v=ev(x)}catch(e){continue}if(Z(v))n++;else if(typeof v=='boolean'||(typeof v=='string'&&NR.test(v)))n++}return n},
IF:a=>{if(AC(a,2,3))throw e1;let c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(AC(a,3,4))throw e1;let v=ev(a[0]);if(v===null)throw e4;let q=Q(a[1]);if(!q)throw e1;let c=WN(a,2);let p=a.length==4?B(ev(a[3])):true;if(c<1)throw e1;if(c>q[2]-q[0]+1)throw e2;let k=L(v,AA([q[0],q[1],q[0],q[3]],0),p?1:0);if(k<0)throw e4;return T2(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(AC(a,2,3))throw e1;let q=Q(a[0]);if(!q)throw e1;let r=WN(a,1);let c=1;if(a.length==3)c=WN(a,2);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw e1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw e2;return T2(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(AC(a,2,3))throw e1;let v=ev(a[0]);if(v===null)throw e4;let q=Q(a[1]);if(!q)throw e1;let t=1;if(a.length==3)t=Math.sign(WN(a,2));if(q[1]!=q[3]&&q[0]!=q[2])throw e4;let k=L(v,AA(q,0),t);if(k<0)throw e4;return k+1},
CONCAT:a=>{let s='';for(let n of a){let q=Q(n);for(let v of q?AA(q,1):[ev(n)])s+=T(v)}return s},
LEFT:a=>S2(a,1),RIGHT:a=>S2(a,0),
LEN:a=>{if(AC(a,1,1))throw e1;return T(ev(a[0])).length},
DATE:a=>{if(AC(a,3,3))throw e1;let y=WN(a,0),m=WN(a,1),d=WN(a,2);if(y<1900||y>9999)throw e5;let t=y*12+m-1,u=F(t/12),s=Date.UTC(u,t-u*12,1)/864e5+d-1-P;if(s<61||s>2958465||s!==s)throw e5;return s},
YEAR:a=>H(a,0),MONTH:a=>H(a,1),DAY:a=>H(a,2)};
function ev(n){let k=n[0];
if(k=='l')return n[1];
if(k=='r')return T2(n[1],n[2]);
if(k=='R')throw e1;
if(k=='m')throw e3;
if(k=='n'){let v=ev(n[2]);if(n[1]=='+')return v;let x=N(v);return x==0?0:-x}
if(k=='p')return N(ev(n[1]))/100;
if(k=='f'){let g=Fn[n[1]];if(!g)throw e3;return g(n[2])}
return Y(n[1],()=>ev(n[2]),()=>ev(n[3]))}
function Y(o,A,B){
if(o=='&')return T(A())+T(B());
if('=<>'.includes(o[0])){let c=O2(A(),B());return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
let x=N(A());let y=N(B());
if(o=='+')return G(x+y);if(o=='-')return G(x-y);if(o=='*')return G(x*y);
if(o=='/'){if(y==0)throw e0;return G(x/y)}
if(x==0&&y==0)throw e5;if(x==0&&y<0)throw e0;
let p=x**y;if(p!==p)throw e5;return G(p)}
const fm=v=>J(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
return od.map(([rf,k])=>rf+'\t'+fm(gv(k&31,k>>5))+'\n').join('')}
for(let id of f.readdirSync(I).sort()){
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
