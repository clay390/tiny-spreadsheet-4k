import{readdirSync as A,readFileSync as B,writeFileSync as H,mkdirSync as K}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=x=>{throw{e:x}};
const Z=v=>v&&typeof v=='object'&&v.e;
const M=new Map();
const k=(c,r)=>r*32+c;
const E9=-2209161600000;
const C=(c,r)=>{
const x=M.get(k(c,r));
if(!x)return null;
if(x.f==null)return x.v;
if(x.i)E('#CIRC!');
if(x.u!==null){if(Z(x.u))throw x.u;return x.u;}
try{const v=eval(x.t);return x.u=v==null?0:v;}catch(e){if(e&&e.e)x.u=e;throw e;}
};
const R=v=>Array.isArray(v)?v.length==2?C(v[0],v[1]):E('#VALUE!'):v;
const j=x=>isFinite(x)?x:E('#NUM!');
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{v=R(v);if(typeof v!='string')return v==null?0:+v;const m=NR.exec(v);if(!m)E('#VALUE!');return m[2]?+m[1]/100:+m[1];};
const T=v=>{v=R(v);return typeof v=='string'?v:v==null?'':typeof v=='number'?v==0?'0':(+v.toPrecision(15))+'':v?'TRUE':'FALSE';};
const Q=v=>{v=R(v);if(typeof v!='string')return v==null?!1:!!v;return(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E('#VALUE!');};
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=(a,b)=>{
a=R(a);b=R(b);
a=a??[0,'',!1][Y(b)];b=b??[0,'',!1][Y(a)];
const x=Y(a),y=Y(b);
return x!=y?x-y:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),0)||(a<b?-1:a>b?1:0);
};
const J=(o,a,b)=>{
if(o=='&')return T(a)+T(b);
if('=<><><>=<='.includes(o)){const c=D(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
const x=N(a),y=N(b);
if(o!='^')return j(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:y==0?E('#DIV/0!'):x/y);
if(x==0&&y==0)E('#NUM!');
if(x==0&&y<0)E('#DIV/0!');
const p=Math.pow(x,y);
if(p!=p)E('#NUM!');
return j(p);
};
const U=(o,v)=>o=='+'?R(v):(-N(v)||0);
const W=v=>Math.trunc(N(v));
const X=v=>Array.isArray(v)?v.length==2?[v[0],v[1],v[0],v[1]]:v:null;
const G=(c,r)=>{try{return C(c,r);}catch{return null;}};
const ck=(a,l,h)=>{if(a.length<l||a.length>h)E('#VALUE!');};
const rc=(q,g)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)g(c,r);};
const V=a=>{
let s=0,n=0,l=1/0,h=-1/0;
const p=w=>{s+=w;n++;l=w<l?w:l;h=w>h?w:h;};
for(const t of a){
const v=t(),q=X(v);
if(q)rc(q,(c,r)=>{const w=C(c,r);typeof w=='number'&&p(w);});
else p(N(v));
}
return[s,n,l,h];
};
const L=(v,l,t)=>{
let f=-1;
for(const i in l){
const x=l[i];
if(x==null||Y(x)!=Y(v))continue;
const o=D(x,v);
if(t==0){if(o==0)return+i;}
else if((t==1?o:-o)<=0)f=+i;
else break;
}
return f;
};
const S=(a,l)=>{ck(a,1,2);const t=T(a[0]()),n=a[1]?W(a[1]()):1;if(n<0)E('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):'';};
const P=(a,w)=>{ck(a,1,1);let n=Math.floor(N(a[0]()));if(n<61||n>2958465)E('#NUM!');const d=new Date(E9+n*864e5);return w==0?d.getUTCFullYear():w==1?d.getUTCMonth()+1:d.getUTCDate();};
const F={
SUM:a=>j(V(a)[0]),
AVERAGE:a=>V(a)[1]?j(V(a)[0]/V(a)[1]):E('#DIV/0!'),
MIN:a=>V(a)[1]&&V(a)[2],
MAX:a=>V(a)[1]&&V(a)[3],
COUNT:a=>{
let n=0;
for(const t of a){
const v=t(),q=X(v);
if(q)rc(q,(c,r)=>typeof G(c,r)=='number'&&n++);
else if(v!=null&&typeof v!='string')n++;
else if(typeof v=='string'){try{N(v);n++;}catch{}}
}
return n;
},
IF:a=>{ck(a,2,3);return Q(a[0]())?R(a[1]()):a[2]?R(a[2]()):!1;},
VLOOKUP:a=>{
ck(a,3,4);
const v=R(a[0]());
if(v==null)E('#N/A');
const q=X(a[1]());
if(!q)E('#VALUE!');
const n=W(a[2]()),p=a[3]?Q(a[3]()):!0;
if(n<1)E('#VALUE!');
if(n>q[2]-q[0]+1)E('#REF!');
const z=[];for(let r=q[1];r<=q[3];r++)z.push(G(q[0],r));
const m=L(v,z,p?1:0);
if(m<0)E('#N/A');
return C(q[0]+n-1,q[1]+m);
},
INDEX:a=>{
ck(a,2,3);
const q=X(a[0]());
if(!q)E('#VALUE!');
let r=W(a[1]()),c=1;
if(a[2])c=W(a[2]());
else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}
if(r<1||c<1)E('#VALUE!');
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E('#REF!');
return C(q[0]+c-1,q[1]+r-1);
},
MATCH:a=>{
ck(a,2,3);
const v=R(a[0]());
if(v==null)E('#N/A');
const q=X(a[1]());
if(!q)E('#VALUE!');
const t=a[2]?Math.sign(W(a[2]())):1;
if(q[1]!=q[3]&&q[0]!=q[2])E('#N/A');
const l=[];rc(q,(c,r)=>l.push(G(c,r)));
const m=L(v,l,t);
if(m<0)E('#N/A');
return m+1;
},
CONCAT:a=>{
let s='';
for(const t of a){
const v=t(),q=X(v);
if(q)rc(q,(c,r)=>s+=T(C(c,r)));
else s+=T(v);
}
return s;
},
LEFT:a=>S(a,!0),
RIGHT:a=>S(a,!1),
LEN:a=>{ck(a,1,1);return T(a[0]()).length;},
DATE:a=>{
ck(a,3,3);
const y=W(a[0]());
if(y<1900||y>9999)E('#NUM!');
const s=(Date.UTC(y,W(a[1]())-1,W(a[2]()))-E9)/864e5;
if(s<61||s>2958465)E('#NUM!');
return s;
},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2),
};
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const TR=[0,v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src,cell){
const ts=[];let m;RE.lastIndex=0;
while(RE.lastIndex<src.length&&(m=RE.exec(src))){let k=1;while(!m[k])k++;ts.push([k-1,TR[k](m[k])]);}
let i=0;
const o=v=>ts[i]?.[0]==4&&ts[i][1]==v;
const x=v=>{if(!o(v))throw 0;i++;};
const f=t=>{
const p=t[1].split(':');
if(p.length==1){const q=at(p[0]);return cell.g.push(q),q;}
const a=at(p[0]),b=at(p[1]);
const q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
cell.h.push(q);
return q;
};
const g=()=>{
const t=ts[i];
if(t&&t[0]==2){
const nx=ts[i+1];
if(!nx||nx[0]==4&&',)'.includes(nx[1])){i++;return '()=>['+f(t).join(',')+']';}
}
return '()=>('+y()+')';
};
const n=(s2,ops)=>()=>{
let a=s2();
while(ts[i]?.[0]==4&&ops.includes(ts[i][1])){a='J("'+ts[i++][1]+'",'+a+','+s2()+')';}
return a;
};
const p=()=>{
const t=ts[i++];
if(t[0]==0)return t[1]+'';
if(t[0]==1)return JSON.stringify(t[1]);
if(t[0]==2){
const q=f(t);
return q[2]===void 0?'C('+q[0]+','+q[1]+')':'E("#VALUE!")';
}
if(t[0]==3){
if(o('(')){
i++;
const as=[];
if(!o(')')){
as.push(g());
while(o(',')){i++;as.push(g());}
}
x(')');
return t[1]in F?'F.'+t[1]+'(['+as.join(',')+'])':'E("#NAME?")';
}
if(t[1]=='TRUE')return'true';
if(t[1]=='FALSE')return'false';
return'E("#NAME?")';
}
const q=y();
x(')');
return q;
};
const u=()=>{
let a=o('-')||o('+')?'U("'+ts[i++][1]+'",'+u()+')':p();
while(o('%')){i++;a='N('+a+')/100';}
return a;
};
const y=n(n(n(n(n(u,'^'),'*/'),'+-'),'&'),'=<><><>=<=');
const z=y();
if(ts[i])throw 0;
return z;
}
function wb(t){
M.clear();
const o=[];
for(const l of t.split('\n')){
if(!l)continue;
const[f,s]=l.split('\t');
const c=f.charCodeAt(0)-64,r=+f.slice(1);
const x={c,r,ref:f,u:null,i:!1,g:[],h:[]};
if(s[0]=='='){x.f=s.slice(1);o.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(k(c,r),x);
}
for(const x of o)x.t=parse(x.f,x);
for(const f of o){
const s=new Set();
for(const q of f.g){const y=M.get(k(q[0],q[1]));y&&y.f!=null&&s.add(y);}
for(const q of f.h)for(const y of o)y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3]&&s.add(y);
f.d=[...s];
}
for(const f of o){
const s=new Set([f]),t=[...f.d];
while(t.length){
const x=t.pop();
if(x===f){f.i=!0;break;}
if(s.has(x))continue;
s.add(x);
t.push(...x.d);
}
}
return o.map(x=>{
let v;
try{v=C(x.c,x.r);}catch(e){v=e&&e.e?e:{e:'#VALUE!'};}
return x.ref+'\t'+(Z(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0))+'\n';
}).join('');
}
for(const id of A(I).sort()){
K(O+'/'+id,{recursive:!0});
H(O+'/'+id+'/values.txt',wb(B(I+'/'+id+'/workbook.txt','utf8')));
}
