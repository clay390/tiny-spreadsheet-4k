 import{readdirSync as A,readFileSync as B,writeFileSync as H,mkdirSync as K}from'node:fs';
 const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
 const Ee=x=>{throw{e:x}};
 const Zz=v=>v&&typeof v=='object'&&v.e;
 const Mm=new Map();
 const $='#VALUE!',_='#DIV/0!';
 const Cc=(c,r)=>{
 const x=Mm.get(r*32+c);
 if(!x)return null;
 if(x.f==null)return x.v;
 if(x.i)Ee('#CIRC!');
 if(x.u!==null)return Zz(x.u)?Ee(x.u.e):x.u;
 try{return x.u=eval(x.t)??0;}catch(e){if(e&&e.e)x.u=e;throw e;}
 };
 const R=v=>Array.isArray(v)?v[2]?Ee($):Cc(v[0],v[1]):v;
 const jj=x=>isFinite(x)?x:Ee('#NUM!');
 const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
 const N=v=>{v=R(v);if(typeof v!='string')return +v;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:Ee($);};
 const T=v=>{v=R(v);return typeof v=='string'?v:v==null?'':typeof v=='number'?(+v.toPrecision(15))+'':v?'TRUE':'FALSE';};
 const Q=v=>{v=R(v);if(typeof v!='string')return !!v;return{TRUE:!0,FALSE:!1}[v.toUpperCase()]??Ee($);};
 const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const D=(a,b)=>{
 a=R(a);b=R(b);
 a??=[0,'',!1][Y(b)];b??=[0,'',!1][Y(a)];
 return(Y(a)-Y(b))||(Y(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),0)||(a<b?-1:a>b?1:0);
 };
 const J=(o,a,b)=>{
 if(o=='&')return T(a)+T(b);
 if('=<><><>=<='.includes(o)){const c=D(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
 const x=N(a),y=N(b);
 if(o!='^')return jj(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:y==0?Ee(_):x/y);
 if(x==0&&y==0)Ee('#NUM!');
 if(x==0&&y<0)Ee(_);
 const p=Math.pow(x,y);
 if(p!=p)Ee('#NUM!');
 return jj(p);
 };
 const U=(o,v)=>o=='+'?R(v):(-N(v)||0);
 const W=v=>Math.trunc(N(v));
 const X=v=>Array.isArray(v)?v.length==2?[v[0],v[1],v[0],v[1]]:v:null;
 const G=(c,r)=>{try{return Cc(c,r);}catch{return null;}};
 const ck=(a,l,h)=>{if(a.length<l||a.length>h)Ee($);};
 const rc=(q,g)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)g(c,r);};
 const V=a=>{
 let s=0,n=0,l=1/0,h=-1/0;
 const p=w=>{s+=w;n++;l=w<l?w:l;h=w>h?w:h;};
 for(const t of a){
 const v=t(),q=X(v);
 if(q)rc(q,(c,r)=>{const w=Cc(c,r);typeof w=='number'&&p(w);});
 else p(N(v));
 }
 return[s,n,l,h];
 };
 const L=(v,l,t)=>{let f=-1;for(const i in l){const x=l[i];if(x!=null&&Y(x)==Y(v)){const o=D(x,v);if(t==0){if(o==0)return+i;}else if((t==1?o:-o)<=0)f=+i;else break;}}return f;};
 const S=(a,l)=>{ck(a,1,2);const t=T(a[0]()),n=a[1]?W(a[1]()):1;if(n<0)Ee($);return l?t.slice(0,n):n?t.slice(-n):'';};
 const P=(a,w)=>{ck(a,1,1);let n=Math.floor(N(a[0]()));if(n<61|n>2958465)Ee('#NUM!');const d=new Date(-2209161600000+n*864e5);return d['getUTC'+['FullYear','Month','Date'][w]]()+(w==1);};
 const F={
 SUM:a=>jj(V(a)[0]),
 AVERAGE:a=>V(a)[1]?jj(V(a)[0]/V(a)[1]):Ee(_),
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
 if(v==null)Ee('#N/A');
 const q=X(a[1]());
 if(!q)Ee($);
 const n=W(a[2]()),p=!a[3]||Q(a[3]());
 if(n<1)Ee($);
 if(n>q[2]-q[0]+1)Ee('#REF!');
 const z=[];rc(q,(c,r)=>c==q[0]&&z.push(G(c,r)));
 const m=L(v,z,p?1:0);
 if(m<0)Ee('#N/A');
 return Cc(q[0]+n-1,q[1]+m);
 },
 INDEX:a=>{
 ck(a,2,3);
 const q=X(a[0]());
 if(!q)Ee($);
 let r=W(a[1]()),c=1;
 if(a[2])c=W(a[2]());
 else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;
 if(r<1||c<1)Ee($);
 if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)Ee('#REF!');
 return Cc(q[0]+c-1,q[1]+r-1);
 },
 MATCH:a=>{
 ck(a,2,3);
 const v=R(a[0]());
 if(v==null)Ee('#N/A');
 const q=X(a[1]());
 if(!q)Ee($);
 const t=a[2]?Math.sign(W(a[2]())):1;
 if(q[1]!=q[3]&&q[0]!=q[2])Ee('#N/A');
 const l=[];rc(q,(c,r)=>l.push(G(c,r)));
 const m=L(v,l,t);
 if(m<0)Ee('#N/A');
 return m+1;
 },
 CONCAT:a=>{
 let s='';
 for(const t of a){
 const v=t(),q=X(v);
 if(q)rc(q,(c,r)=>s+=T(Cc(c,r)));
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
 if(y<1900||y>9999)Ee('#NUM!');
 const s=(Date.UTC(y,W(a[1]())-1,W(a[2]()))+2209161600000)/864e5;
 if(s<61||s>2958465)Ee('#NUM!');
 return s;
 },
 YEAR:a=>P(a,0),
 MONTH:a=>P(a,1),
 DAY:a=>P(a,2),
 };
 const RE=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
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
 if(t?.[0]==2&&(!ts[i+1]||ts[i+1][0]==4&&',)'.includes(ts[i+1][1]))){i++;return '()=>['+f(t).join(',')+']';}
 return '()=>('+y()+')';
 };
 const n=(s2,ops)=>()=>{
 let a=s2();
 for(;ts[i]?.[0]==4&&ops.includes(ts[i][1]);)a='J("'+ts[i++][1]+'",'+a+','+s2()+')';
 return a;
 };
 const p=()=>{
 const t=ts[i++];
 if(t[0]==0)return t[1]+'';
 if(t[0]==1)return JSON.stringify(t[1]);
 if(t[0]==2){
 const q=f(t);
 return q[2]===void 0?'Cc('+q[0]+','+q[1]+')':'Ee($)';
 }
 if(t[0]==3){
 if(o('(')){
 i++;
 const as=[];
 for(;!o(')');){as.push(g());if(!o(','))break;i++;}
 x(')');
 return t[1]in F?'F.'+t[1]+'(['+as.join(',')+'])':'Ee("#NAME?")';
 }
 return{TRUE:'true',FALSE:'false'}[t[1]]??'Ee("#NAME?")';
 }
 const q=y();
 x(')');
 return q;
 };
 const u=()=>{
 let a=o('-')||o('+')?'U("'+ts[i++][1]+'",'+u()+')':p();
 for(;o('%');a='N('+a+')/100')i++;
 return a;
 };
 const y=n(n(n(n(n(u,'^'),'*/'),'+-'),'&'),'=<><><>=<=');
 const z=y();
 if(ts[i])throw 0;
 return z;
 }
 function wb(t){
 Mm.clear();
 const o=[];
 for(const l of t.split('\n'))if(l){
 const[f,s]=l.split('\t');
 const c=f.charCodeAt(0)-64,r=+f.slice(1);
 const x={c,r,ref:f,u:null,i:!1,g:[],h:[]};
 if(s[0]=='='){x.f=s.slice(1);o.push(x);}
 else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
 Mm.set(r*32+c,x);
 }
 for(const x of o)x.t=parse(x.f,x);
 for(const f of o){
 const s=new Set();
 for(const q of f.g){const y=Mm.get(q[1]*32+q[0]);y?.f!=null&&s.add(y);}
 for(const q of f.h)rc(q,(c,r)=>{const y=Mm.get(r*32+c);y?.f!=null&&s.add(y);});
 f.d=[...s];
 }
 for(const f of o){
 const s=new Set([f]),t=[...f.d];
 while(t.length){
 const x=t.pop();
 if(x===f){f.i=!0;break;}
 s.has(x)||(s.add(x),t.push(...x.d));
 }
 }
 return o.map(x=>{
 let v;
 try{v=Cc(x.c,x.r);}catch(e){v=e?.e?e:{e:$};}
 return x.ref+'\t'+(Zz(v)?v.e:({boolean:v?'TRUE':'FALSE',string:JSON.stringify(v),number:String(v||0)}[typeof v]))+'\n';
 }).join('');
 }
 for(const id of A(I).sort()){
 K(O+'/'+id,{recursive:!0});
 H(O+'/'+id+'/values.txt',wb(B(I+'/'+id+'/workbook.txt','utf8')));
 }
