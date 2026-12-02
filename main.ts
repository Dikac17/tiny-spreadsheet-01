import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',B=Date.UTC(1899,11,30);
let C,SK;
const E=c=>({e:c}),F=v=>v&&v.e,R=v=>v&&v.r;
const VE='#VALUE!',DE='#DIV/0!',NE='#NUM!',AE='#N/A',RE='#REF!',CE='#CIRC!',ME='#NAME?';
const K=(c,r)=>r*32+c,RN=k=>String.fromCharCode(65+k%32)+((k/32)|0),RK=s=>{s=s.replace(/\$/g,'').toUpperCase();return K(s.charCodeAt(0)-65,+s.slice(1))};
const RC=(a,b)=>{let o=[],x=a%32,y=(a/32)|0,u=b%32,v=(b/32)|0,r1=y<v?y:v,r2=y<v?v:y,c1=x<u?x:u,c2=x<u?u:x;for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(K(c,r));return o};
const OP=['<=>=<>','&','+-','*/','^'];
const TK=/"(""|[^"])*"|[$A-Za-z][\w$]*|\d*\.?\d+|<=|>=|<>|[&%+*/^(),:=<>-]/g;
function PF(s){let t=s.match(TK)||[],i=0;const P=()=>t[i++],pe=()=>t[i];
const ex=p=>{let l=un();for(;;){let o=pe(),q=OP.findIndex(a=>a.includes(o))+1;if(!q||q<p)break;P();let r=ex(q+1);l=[o,l,r]}return l};
const un=()=>{let o=pe();if(o=='-'||o=='+'){P();let e=un();return o=='-'?['~',e]:e}let e=pr();while(pe()=='%'){P();e=['%',e]}return e};
const pr=()=>{let o=P();
if(o=='('){let e=ex(1);P();return e}
if(o[0]=='"')return['"',o.slice(1,-1).replace(/""/g,'"')];
if(o[0]>='0'&&o[0]<='9'||o[0]=='.')return['#',+o];
if(/^\$?[A-Za-z]\$?\d+$/.test(o)){let a=RK(o);if(pe()==':'){P();return[':',a,RK(P())]}return['@',a]}
let u=o.toUpperCase();
if(pe()=='('){P();let a=[];while(pe()!=')'){a.push(ex(1));if(pe()==',')P()}P();return['!',u,a]}
return u=='TRUE'?['b',true]:u=='FALSE'?['b',false]:['?']};
let a=ex(1);if(i<t.length)throw 0;return a}
const V=k=>{let c=C.get(k);if(!c||!c.f)return c?c.v:null;if(c.m!==undefined)return c.m;let j=SK.indexOf(k);if(j>=0){for(let q=j;q<SK.length;q++)C.get(SK[q]).m=E(CE);return E(CE)}SK.push(k);let v=ev(c.f);SK.pop();if(c.m!==undefined)v=c.m;c.m=v;return v};
const NR=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;
const N=v=>{if(F(v))return v;if(R(v))return E(VE);if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;let t=v.trim(),p=t.endsWith('%');return NR.test(p?t.slice(0,-1):t)?p?+t.slice(0,-1)/100:+t:E(VE)};
const T=v=>F(v)?v:R(v)?E(VE):v===null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const U=v=>F(v)?v:R(v)?E(VE):v===null?false:typeof v=='boolean'?v:typeof v=='number'?v!==0:(v=v.toLowerCase())=='true'?true:v=='false'?false:E(VE);
const BL=(a,b)=>a===null?typeof b=='number'?0:typeof b=='string'?'':false:a;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cs=(a,b)=>typeof a=='number'?Math.sign(a-b):typeof a=='string'?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):(a?1:0)-(b?1:0);
const CO=(o,a,b)=>{if(F(a))return a;if(F(b))return b;if(R(a)||R(b))return E(VE);if(a===null&&b===null)return o=='='||o=='<='||o=='>=';a=BL(a,b);b=BL(b,a);let x=rk(a),y=rk(b),c=x!=y?x<y?-1:1:cs(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0};
const AR=(o,a,b)=>{let x=N(a);if(F(x))return x;let y=N(b);if(F(y))return y;if(o=='/'){if(y==0)return E(DE);let r=x/y;return Number.isFinite(r)?r:E(NE)}if(o=='^'){if(x==0)return y==0?E(NE):y<0?E(DE):0;let r=Math.pow(x,y);return Number.isNaN(r)?E(NE):Number.isFinite(r)?r:E(NE)}let r=o=='+'?x+y:o=='-'?x-y:x*y;return Number.isFinite(r)?r:E(NE)};
const LK=(v,l,t)=>{let w=typeof v,b=-1;for(let i=0;i<l.length;i++){let c=l[i];if(c===null||F(c)||typeof c!=w)continue;let k=cs(c,v);if(t==0){if(k==0)return i}else if(t==1){if(k>0)break;b=i}else{if(k<0)break;b=i}}return b};
const RC2=n=>n[0]=='@'?[n[1]]:RC(n[1],n[2]);
const SH=t=>{let g=RC2(t),a=g[0],b=g[g.length-1];return[a%32,(a/32)|0,b%32-a%32+1,((b/32)|0)-((a/32)|0)+1]};
const IT=(a,f)=>{for(let n of a){let g=n[0]=='@'||n[0]==':';for(let k of g?RC2(n):[0]){let r=f(g?V(k):ev(n),g?0:1);if(r!==undefined)return r}}};
function AG(m,a){if(!a.length)return E(VE);let v=[],e=IT(a,(x,w)=>{if(F(x))return x;if(w&&(x=N(x),F(x)))return x;if(typeof x=='number')v.push(x)});if(e!==undefined)return e;if(m=='s'||m=='a'){let s=0;for(let x of v)if(!Number.isFinite(s+=x))return E(NE);return m=='s'?s:v.length?s/v.length:E(DE)}if(!v.length)return 0;return Math[m=='n'?'min':'max'](...v)}
function CT(a){if(!a.length)return E(VE);let n=0;IT(a,(x,w)=>{if(F(x)||R(x))return;if(typeof x=='number'||w&&(typeof x=='boolean'||typeof x=='string'&&!F(N(x))))n++});return n}
function CC(a){if(!a.length)return E(VE);let s='',e=IT(a,x=>{if(F(x=T(x)))return x;s+=x});if(e!==undefined)return e;return s}
const LR=(l,a)=>{if(!a.length||a.length>2)return E(VE);let t=T(ev(a[0]));if(F(t))return t;let n=1;if(a.length>1&&(n=N(ev(a[1])),F(n)))return n;n=Math.trunc(n);if(n<0)return E(VE);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const DT=a=>{if(a.length!=3)return E(VE);let y=N(ev(a[0])),m=N(ev(a[1])),d=N(ev(a[2]));if(F(y))return y;if(F(m))return m;if(F(d))return d;y=Math.trunc(y);if(y<1900||y>9999)return E(NE);let s=Math.round((Date.UTC(y,Math.trunc(m)-1,Math.trunc(d))-B)/864e5);return s<61||s>2958465||!Number.isFinite(s)?E(NE):s};
const YM=(k,a)=>{if(a.length!=1)return E(VE);let x=N(ev(a[0]));if(F(x))return x;let s=Math.floor(x);let d=new Date(B+s*864e5);return s<61||s>2958465?E(NE):k=='Y'?d.getUTCFullYear():k=='M'?d.getUTCMonth()+1:d.getUTCDate()};
function VL(a){if(a.length<2||a.length>4)return E(VE);let v=ev(a[0]);if(F(v))return v;if(v===null)return E(AE);let t=a[1];if(t[0]!='@'&&t[0]!=':')return E(VE);let c=N(ev(a[2]));if(F(c))return c;let p=true;if(a.length>3){let x=U(ev(a[3]));if(F(x))return x;p=x}c=Math.trunc(c);if(c<1)return E(VE);let[lc,lr,w,h]=SH(t);if(c>w)return E(RE);let q=LK(v,RC(K(lc,lr),K(lc,lr+h-1)).map(V),p?1:0);if(q<0)return E(AE);return V(K(lc+c-1,lr+q))}
function IX(a){if(a.length<2||a.length>3)return E(VE);let t=a[0];if(t[0]!='@'&&t[0]!=':')return E(VE);let[lc,lr,w,h]=SH(t),r=N(ev(a[1]));if(F(r))return r;let ri=Math.trunc(r),ci=1;if(a.length==2&&h==1&&w>1){ci=ri;ri=1}else if(a.length>2){let x=N(ev(a[2]));if(F(x))return x;ci=Math.trunc(x)}if(ri<1||ci<1)return E(VE);if(ri>h||ci>w)return E(RE);return V(K(lc+ci-1,lr+ri-1))}
function MT(a){if(a.length<2||a.length>3)return E(VE);let v=ev(a[0]);if(F(v))return v;if(v===null)return E(AE);let t=a[1];if(t[0]!='@'&&t[0]!=':')return E(VE);let y=1;if(a.length>2&&(y=N(ev(a[2])),F(y)))return y;y=Math.sign(Math.trunc(y));let[,,w,h]=SH(t);if(h>1&&w>1)return E(AE);let q=LK(v,RC2(t).map(V),y);return q<0?E(AE):q+1}
const FN={SUM:a=>AG('s',a),AVERAGE:a=>AG('a',a),MIN:a=>AG('n',a),MAX:a=>AG('x',a),COUNT:CT,CONCAT:CC,LEFT:a=>LR(1,a),RIGHT:a=>LR(0,a),LEN:a=>{if(a.length!=1)return E(VE);let t=T(ev(a[0]));return F(t)?t:t.length},IF:a=>{if(a.length<2||a.length>3)return E(VE);let c=U(ev(a[0]));if(F(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:VL,INDEX:IX,MATCH:MT,DATE:DT,YEAR:a=>YM('Y',a),MONTH:a=>YM('M',a),DAY:a=>YM('D',a)};
const CF=(n,a)=>FN[n]?FN[n](a):E(ME);
function ev(n){let t=n[0];switch(t){
case'#':case'"':case'b':return n[1];
case'?':return E(ME);
case'@':return V(n[1]);
case':':return{r:RC2(n)};
case'~':case'%':{let x=N(ev(n[1]));return F(x)?x:t=='~'?-x:x/100}
case'!':return CF(n[1],n[2]);
default:{let a=ev(n[1]);if(F(a))return a;let b=ev(n[2]);if(F(b))return b;if(t=='&')return(a=T(a),F(a)?a:(b=T(b),F(b)?b:a+b));return OP[0].includes(t)?CO(t,a,b):AR(t,a,b)}}}
const FM=v=>v===null?'0':typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':F(v)?v.e:VE;
for(let id of readdirSync(I).sort()){let L=readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n');C=new Map();SK=[];let f=[];for(let l of L){if(!l)continue;let[a,c]=l.split('\t'),k=RK(a);c=c||'';if(c[0]=='='){let x;try{x=PF(c.slice(1))}catch{x=['?']}C.set(k,{f:x});f.push(k)}else C.set(k,{v:c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c})}let o=[];for(let k of f){let v;try{v=V(k)}catch{v=E(VE);SK.length=0}o.push(RN(k)+'\t'+FM(v)+'\n')}mkdirSync(`${O}/${id}`,{recursive:true});writeFileSync(`${O}/${id}/values.txt`,o.join(''))}
