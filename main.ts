import*as f from'node:fs';
const I='/input',O='/output',B=Date.UTC(1899,11,30);
let C,SK;
const E=c=>({e:c}),Y=v=>typeof v,G=Math.trunc;
const VE='#VALUE!',DE='#DIV/0!',NE='#NUM!',AE='#N/A',RE='#REF!',CE='#CIRC!',ME='#NAME?';
const K=(c,r)=>r*32+c,RK=s=>{s=s.replaceAll('$','').toUpperCase();return K(s.charCodeAt(0)-65,+s.slice(1))};
const RC=(a,b)=>{let o=[],x=a%32,y=a/32|0,u=b%32,v=b/32|0,r1=y<v?y:v,r2=y+v-r1,c1=x<u?x:u,c2=x+u-c1;for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(K(c,r));return o};
const PF=s=>{let t=s.match(/"(""|[^"])*"|\d*\.?\d+|[\w$]+|<=|>=|<>|[^\w$".\s]/g)||[],i=0;const P=x=>x?t[i++]:t[i];
const ex=p=>{let l=un();for(;;){let o=P(),q=['<=>=<>','&','+-','*/','^'].findIndex(a=>a.includes(o))+1;if(!q||q<p)break;P(1);let r=ex(q+1);l=[o,l,r]}return l};
const un=()=>{let o=P();if('+-'.includes(o)){P(1);let e=un();return o=='-'?['~',e]:e}let e=pr();while(P()=='%'){P(1);e=['%',e]}return e};
const pr=()=>{let o=P(1);
if(o=='('){let e=ex(1);P(1);return e}
if(o[0]=='"')return['"',o.slice(1,-1).replace(/""/g,'"')];
if(/^[\d.]/.test(o))return['#',+o];
if(/^\$?[A-Za-z]\$?\d+$/.test(o)){let a=RK(o);if(P()==':'){P(1);return[':',a,RK(P(1))]}return['@',a]}
let u=o.toUpperCase();
if(P()=='('){P(1);let a=[];while(P()!=')'){a.push(ex(1));if(P()==',')P(1)}P(1);return['!',u,a]}
return u=='TRUE'?['b',true]:u=='FALSE'?['b',false]:['?']};
let a=ex(1);if(i<t.length)throw 0;return a}
const V=k=>{let c=C.get(k);if(!c||!c.f)return c?c.v:null;if(c.m!==undefined)return c.m;let j=SK.indexOf(k);if(j>=0){SK.slice(j).forEach(q=>C.get(q).m=E(CE));return E(CE)}SK.push(k);let v=ev(c.f);SK.pop();return c.m=c.m!==undefined?c.m:v};
const N=v=>{if(v?.e)return v;if(v?.r)return E(VE);if(v===null)return 0;if(Y(v)=='number')return v;if(Y(v)=='boolean')return +v;let t=v.trim(),p=t.endsWith('%');return/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(p?t.slice(0,-1):t)?p?t.slice(0,-1)/100:+t:E(VE)};
const T=v=>v?.e?v:v?.r?E(VE):v===null?'':Y(v)=='string'?v:Y(v)=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const U=v=>v?.e?v:v?.r?E(VE):v===null?0:Y(v)=='boolean'?+v:Y(v)=='number'?+!!v:(v=v.toLowerCase())=='true'?1:v=='false'?0:E(VE);
const BL=(a,b)=>a===null?Y(b)=='number'?0:Y(b)=='string'?'':false:a;
const rk=v=>Y(v)=='number'?0:Y(v)=='string'?1:2;
const cs=(a,b)=>Y(a)=='number'?Math.sign(a-b):Y(a)=='string'?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):+!!a-+!!b;
const CO=(o,a,b)=>{if(a?.e)return a;if(b?.e)return b;if(a?.r||b?.r)return E(VE);if(a===null&&b===null)return '<=>='.includes(o);a=BL(a,b);b=BL(b,a);let x=rk(a),y=rk(b),c=x!=y?x<y?-1:1:cs(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0};
const AR=(o,a,b)=>{let x=N(a);if(x?.e)return x;let y=N(b);if(y?.e)return y;if(o=='/'){if(y==0)return E(DE);let r=x/y;return isFinite(r)?r:E(NE)}if(o=='^'){if(x==0)return y==0?E(NE):y<0?E(DE):0;let r=x**y;return r!=r?E(NE):isFinite(r)?r:E(NE)}let r=o=='+'?x+y:o=='-'?x-y:x*y;return isFinite(r)?r:E(NE)};
const LK=(v,l,t)=>{let w=Y(v),b=-1;for(let i=0;i<l.length;i++){let c=l[i];if(c===null||c?.e||Y(c)!=w)continue;let k=cs(c,v);if(t==0){if(k==0)return i}else{if(t==1?k>0:k<0)break;b=i}}return b};
const RC2=n=>n[0]=='@'?[n[1]]:RC(n[1],n[2]);
const RG=t=>{if(!'@:'.includes(t[0]))return 0;let g=RC2(t),a=g[0],b=g.at(-1);return[a%32,a/32|0,b%32-a%32+1,(b/32|0)-(a/32|0)+1]};
const IT=(a,f)=>{for(let n of a){let g='@:'.includes(n[0]);for(let k of g?RC2(n):[0]){let r=f(g?V(k):ev(n),+!g);if(r!==undefined)return r}}};
const AG=(m,a)=>{if(!a.length)return E(VE);let v=[],e=IT(a,(x,w)=>{if(x?.e)return x;if(w&&(x=N(x),x?.e))return x;if(Y(x)=='number')v.push(x)});if(e!==undefined)return e;if(m<2){let s=0;for(let x of v)if(!isFinite(s+=x))return E(NE);return m==0?s:v.length?s/v.length:E(DE)}return v.length?Math[m==2?'min':'max'](...v):0}
const CT=a=>{if(!a.length)return E(VE);let n=0;IT(a,(x,w)=>{if(x?.e||x?.r)return;if(Y(x)=='number'||w&&(Y(x)=='boolean'||Y(x)=='string'&&!N(x)?.e))n++});return n}
const CC=a=>{if(!a.length)return E(VE);let s='',e=IT(a,x=>{if((x=T(x))?.e)return x;s+=x});if(e!==undefined)return e;return s}
const LR=(l,a)=>{if(!a.length||a.length>2)return E(VE);let t=T(ev(a[0]));if(t?.e)return t;let n=1;if(a.length>1&&(n=N(ev(a[1])),n?.e))return n;n=G(n);if(n<0)return E(VE);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const DT=a=>{if(a.length!=3)return E(VE);let y=N(ev(a[0])),m=N(ev(a[1])),d=N(ev(a[2]));if(y?.e)return y;if(m?.e)return m;if(d?.e)return d;y=G(y);if(y<1900||y>9999)return E(NE);let s=Math.round((Date.UTC(y,G(m)-1,G(d))-B)/864e5);return s<61||s>2958465||!isFinite(s)?E(NE):s};
const YM=(k,a)=>{if(a.length!=1)return E(VE);let x=N(ev(a[0]));if(x?.e)return x;let s=Math.floor(x);let d=new Date(B+s*864e5);return s<61||s>2958465?E(NE):k=='Y'?d.getUTCFullYear():k=='M'?d.getUTCMonth()+1:d.getUTCDate()};
const VL=a=>{if(a.length<2||a.length>4)return E(VE);let v=ev(a[0]);if(v?.e)return v;if(v===null)return E(AE);let s=RG(a[1]);if(!s)return E(VE);let c=N(ev(a[2]));if(c?.e)return c;let p=1;if(a.length>3){let x=U(ev(a[3]));if(x?.e)return x;p=x}c=G(c);if(c<1)return E(VE);let[lc,lr,w,h]=s;if(c>w)return E(RE);let q=LK(v,RC(K(lc,lr),K(lc,lr+h-1)).map(V),p);if(q<0)return E(AE);return V(K(lc+c-1,lr+q))}
const IX=a=>{if(a.length<2||a.length>3)return E(VE);let s=RG(a[0]);if(!s)return E(VE);let[lc,lr,w,h]=s,r=N(ev(a[1]));if(r?.e)return r;let ri=G(r),ci=1;if(a.length==2&&h==1&&w>1){ci=ri;ri=1}else if(a.length>2){let x=N(ev(a[2]));if(x?.e)return x;ci=G(x)}if(ri<1||ci<1)return E(VE);if(ri>h||ci>w)return E(RE);return V(K(lc+ci-1,lr+ri-1))}
const MT=a=>{if(a.length<2||a.length>3)return E(VE);let v=ev(a[0]);if(v?.e)return v;if(v===null)return E(AE);let s=RG(a[1]);if(!s)return E(VE);let y=1;if(a.length>2&&(y=N(ev(a[2])),y?.e))return y;y=Math.sign(G(y));let[,,w,h]=s;if(h>1&&w>1)return E(AE);let q=LK(v,RC2(a[1]).map(V),y);return q<0?E(AE):q+1}
const FN={SUM:a=>AG(0,a),AVERAGE:a=>AG(1,a),MIN:a=>AG(2,a),MAX:a=>AG(3,a),COUNT:CT,CONCAT:CC,LEFT:a=>LR(1,a),RIGHT:a=>LR(0,a),LEN:a=>{if(a.length!=1)return E(VE);let t=T(ev(a[0]));return t?.e?t:t.length},IF:a=>{if(a.length<2||a.length>3)return E(VE);let c=U(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:VL,INDEX:IX,MATCH:MT,DATE:DT,YEAR:a=>YM('Y',a),MONTH:a=>YM('M',a),DAY:a=>YM('D',a)};
const CF=(n,a)=>FN[n]?FN[n](a):E(ME);
const ev=n=>{let t=n[0];switch(t){
case'#':case'"':case'b':return n[1];
case'?':return E(ME);
case'@':return V(n[1]);
case':':return{r:RC2(n)};
case'~':case'%':{let x=N(ev(n[1]));return x?.e?x:t=='~'?-x:x/100}
case'!':return CF(n[1],n[2]);
default:{let a=ev(n[1]);if(a?.e)return a;let b=ev(n[2]);if(b?.e)return b;if(t=='&')return(a=T(a),a?.e?a:(b=T(b),b?.e?b:a+b));return '<=>=<>'.includes(t)?CO(t,a,b):AR(t,a,b)}}}
const FM=v=>v===null?'0':Y(v)=='number'?String(v):Y(v)=='string'?JSON.stringify(v):Y(v)=='boolean'?v?'TRUE':'FALSE':v?.e?v.e:VE;
for(let id of f.readdirSync(I).sort()){let L=f.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n');C=new Map();SK=[];let f2=[];for(let l of L){if(!l)continue;let[a,c]=l.split('\t'),k=RK(a);c=c||'';if(c[0]=='='){let x;try{x=PF(c.slice(1))}catch{x=['?']}C.set(k,{f:x});f2.push(k)}else C.set(k,{v:c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d*\.?\d+$/.test(c)?+c:c})}let o=[];for(let k of f2){let v;try{v=V(k)}catch{v=E(VE);SK.length=0}o.push(String.fromCharCode(65+k%32)+(k/32|0)+'\t'+FM(v)+'\n')}f.mkdirSync(`${O}/${id}`,{recursive:true});f.writeFileSync(`${O}/${id}/values.txt`,o.join(''))}
