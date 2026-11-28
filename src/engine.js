var ENGINE=(function(){
var V={p:100,n:320,b:330,r:500,q:900,k:0};
var PST={
p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
var deadline=0,stop=false,nodes=0;
function ev(ch){var s=0,B=ch.board();for(var r=0;r<8;r++)for(var f=0;f<8;f++){var p=B[r][f];if(!p)continue;var i=p.color==='w'?r*8+f:(7-r)*8+f;var v=V[p.type]+PST[p.type][i];s+=p.color==='w'?v:-v}return ch.turn()==='w'?s:-s}
function order(ms){return ms.map(function(m){var s=0;if(m.captured)s=10*V[m.captured]-V[m.piece]+50;if(m.promotion)s+=800;if(m.san.indexOf('+')>-1)s+=30;return [s,m]}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return x[1]})}
function q(ch,a,b,d){nodes++;var sp=ev(ch);if(sp>=b)return b;if(a<sp)a=sp;if(d<=0)return a;var ms=order(ch.moves({verbose:true}).filter(function(m){return m.captured||m.promotion}));for(var i=0;i<ms.length;i++){ch.move(ms[i]);var s=-q(ch,-b,-a,d-1);ch.undo();if(s>=b)return b;if(s>a)a=s}return a}
function ab(ch,d,a,b,ply,qd){if((++nodes&511)===0&&Date.now()>deadline)stop=true;if(stop)return 0;
 if(d<=0)return qd>0?q(ch,a,b,qd):ev(ch);
 var ms=ch.moves({verbose:true});if(!ms.length)return ch.inCheck()?-100000+ply:0;
 ms=order(ms);for(var i=0;i<ms.length;i++){ch.move(ms[i]);var s=-ab(ch,d-1,-b,-a,ply+1,qd);ch.undo();if(stop)return 0;if(s>=b)return b;if(s>a)a=s}return a}
var CFG=[null,{d:1,qd:0,T:230,t:900},{d:2,qd:2,T:70,t:1500},{d:3,qd:3,T:15,t:2600},{d:3,qd:6,T:0,t:3500}];
function think(fen,level){var ch=new Chess(fen);var c=CFG[level]||CFG[2];deadline=Date.now()+c.t;stop=false;nodes=0;
 var ms=order(ch.moves({verbose:true}));if(!ms.length)return null;var sc=[],best=-1e9;
 for(var i=0;i<ms.length;i++){var m=ms[i];ch.move(m);var s;
  if(ch.isCheckmate())s=100000;else if(ch.isDraw())s=0;else{var lo=c.T===0||level>=3?best-120:-1e9;s=-ab(ch,c.d-1,-1e9,-lo,1,c.qd)}
  ch.undo();if(stop&&i>0)break;sc.push([s,m]);if(s>best)best=s}
 sc.sort(function(a,b){return b[0]-a[0]});
 if(!c.T)return sc[0][1];
 var mx=sc[0][0],w=sc.map(function(x){return Math.exp((x[0]-mx)/c.T)}),tot=w.reduce(function(a,b){return a+b},0),r=Math.random()*tot;
 for(var j=0;j<sc.length;j++){r-=w[j];if(r<=0)return sc[j][1]}return sc[0][1]}
function evaluate(fen){var ch=new Chess(fen);deadline=Date.now()+800;stop=false;var s=q(ch,-1e9,1e9,4);return ch.turn()==='w'?s:-s}
function top(fen){var ch=new Chess(fen);deadline=Date.now()+2600;stop=false;var ms=order(ch.moves({verbose:true})),out=[];
 for(var i=0;i<ms.length;i++){var m=ms[i];ch.move(m);var s=ch.isCheckmate()?100000:ch.isDraw()?0:-ab(ch,1,-1e9,1e9,1,4);ch.undo();if(stop&&out.length>2)break;out.push({from:m.from,to:m.to,promotion:m.promotion,san:m.san,score:s})}
 out.sort(function(a,b){return b.score-a.score});return out}
function analyze(fen){var list=top(fen);if(!list.length)return {list:list,reply:null};
 var ch=new Chess(fen);deadline=Date.now()+3200;stop=false;var n=Math.min(6,list.length),res=[];
 for(var i=0;i<n;i++){var c=list[i];ch.move({from:c.from,to:c.to,promotion:c.promotion});var s=ch.isCheckmate()?100000:ch.isDraw()?0:-ab(ch,2,-1e9,1e9,1,5);ch.undo();if(stop)break;res.push(s)}
 if(res.length===n){for(var j=0;j<n;j++)list[j].score=res[j];list=list.slice(0,n).sort(function(a,b){return b.score-a.score}).concat(list.slice(n))}
 var reply=null,b=list[0];ch.move({from:b.from,to:b.to,promotion:b.promotion});
 if(!ch.isGameOver()){var r=top(ch.fen());if(r.length)reply={san:r[0].san,from:r[0].from,to:r[0].to}}
 return {list:list,reply:reply}}
return {think:think,evaluate:evaluate,top:top,analyze:analyze};
})();
