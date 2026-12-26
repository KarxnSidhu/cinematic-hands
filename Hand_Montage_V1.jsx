(function(){
app.beginUndoGroup('Hand Montage V1');
try {
var p=app.project || app.newProject(), W=1080,H=1920,F=30,D=12;
var folder=p.items.addFolder('HAND MONTAGE V1');
function comp(n,w,h,d){var c=p.items.addComp(n,w,h,1,d,F);c.parentFolder=folder;return c;}
var main=comp('MASTER - Hand Montage',W,H,D);
function tr(l,n){return l.property('ADBE Transform Group').property(n);}
function keys(prop,a){for(var i=0;i<a.length;i++){prop.setValueAtTime(a[i][0],a[i][1]);}for(var j=1;j<=prop.numKeys;j++){try{var v=prop.keyValue(j), dim=(prop.isSpatial?1:(v instanceof Array?v.length:1)), e=[];for(var k=0;k<dim;k++)e.push(new KeyframeEase(0,65));prop.setTemporalEaseAtKey(j,e,e);}catch(ignore){}}}
function poly(c,n,pts,col){var l=c.layers.addShape();l.name=n;var g=l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');var q=g.property('ADBE Vectors Group');var path=q.addProperty('ADBE Vector Shape - Group');var s=new Shape();s.vertices=pts;s.closed=true;s.inTangents=[];s.outTangents=[];for(var i=0;i<pts.length;i++){s.inTangents.push([0,0]);s.outTangents.push([0,0]);}path.property('ADBE Vector Shape').setValue(s);q.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(col);tr(l,'ADBE Position').setValue([0,0]);return l;}
function ellipse(c,n,x,y,w,h,col){var l=c.layers.addShape();l.name=n;var g=l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group').property('ADBE Vectors Group');var e=g.addProperty('ADBE Vector Shape - Ellipse');e.property('ADBE Vector Ellipse Size').setValue([w,h]);g.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(col);tr(l,'ADBE Position').setValue([x,y]);return l;}
function text(c,s,x,y,size){var l=c.layers.addText(s);var a=l.property('ADBE Text Properties').property('ADBE Text Document');var d=a.value;d.fontSize=size;d.fillColor=[1,1,1];d.justification=ParagraphJustification.CENTER_JUSTIFY;a.setValue(d);tr(l,'ADBE Position').setValue([x,y]);return l;}
main.layers.addSolid([0.018,0.02,0.027],'Background',W,H,1,D);
var colors=[[.16,.23,.30],[.32,.17,.19],[.16,.29,.24],[.24,.20,.33]];
for(var i=0;i<4;i++){
 var c=comp('REPLACE FOOTAGE 0'+(i+1),960,540,3);c.layers.addSolid(colors[i],'DELETE OR COVER - placeholder',960,540,1,3);text(c,'CLIP 0'+(i+1),480,275,65);text(c,'Replace inside this composition',480,335,25);
 var l=main.layers.add(c), t=i*3;l.name='3D PANEL 0'+(i+1);l.startTime=t;l.inPoint=t;l.outPoint=t+3;l.threeDLayer=true;l.motionBlur=true;
 keys(tr(l,'ADBE Position'),[[t,[540,1080,450]],[t+.65,[540,900,0]],[t+2.2,[540,900,-80]],[t+2.97,[i%2?1250:-170,800,350]]]);
 keys(tr(l,'ADBE Scale'),[[t,[25,25,25]],[t+.65,[100,100,100]],[t+2.2,[112,112,112]],[t+2.97,[65,65,65]]]);
 keys(tr(l,'ADBE Rotate Y'),[[t,-65],[t+.65,0],[t+2.2,0],[t+2.97,i%2?70:-70]]);
 keys(tr(l,'ADBE Rotate Z'),[[t,-12],[t+.65,0],[t+2.2,0],[t+2.97,12]]);
 keys(tr(l,'ADBE Opacity'),[[t,0],[t+.25,100],[t+2.65,100],[t+2.97,0]]);
}
var hand=comp('HAND RIG - editable fingers',480,480,D), white=[.95,.95,.95], shade=[.77,.79,.82];
poly(hand,'Wrist and palm',[[0,455],[0,345],[125,275],[150,195],[195,155],[265,170],[300,220],[275,305],[220,350],[105,480],[0,480]],white);
poly(hand,'Palm shading',[[0,455],[125,350],[190,315],[220,350],[105,480],[0,480]],shade);
function finger(n,x,y,len,w,angle){var a=ellipse(hand,n+' - base',x,y,w,len,white);tr(a,'ADBE Anchor Point').setValue([0,len*.36]);tr(a,'ADBE Position').setValue([x,y+len*.36]);var r=tr(a,'ADBE Rotate Z');var arr=[];for(var j=0;j<4;j++){var t=j*3;arr.push([t,angle-12],[t+.65,angle],[t+1.5,angle+10],[t+2.2,angle],[t+2.97,angle-18]);}keys(r,arr);return a;}
finger('Index',268,130,170,47,48);finger('Middle',220,110,165,49,35);finger('Ring',175,135,135,45,24);finger('Little',139,175,105,39,15);finger('Thumb',302,250,118,54,68);
for(var side=0;side<2;side++){var h=main.layers.add(hand);h.name=side?'RIGHT HAND':'LEFT HAND';h.motionBlur=true;tr(h,'ADBE Scale').setValue([side?-82:82,82]);var a=[],b=[];for(var j=0;j<4;j++){var t=j*3, x=side?880:200, sign=side?-1:1;a.push([t,[x-sign*220,1500]],[t+.65,[x,1250]],[t+1.5,[x+sign*55,1190]],[t+2.2,[x,1250]],[t+2.97,[x-sign*220,1500]]);b.push([t,-sign*18],[t+.65,0],[t+1.5,sign*8],[t+2.2,0],[t+2.97,-sign*18]);}keys(tr(h,'ADBE Position'),a);keys(tr(h,'ADBE Rotate Z'),b);}
main.motionBlur=true;main.openInViewer();alert('Template created. Open REPLACE FOOTAGE 01-04, add your footage above placeholders, hide placeholder layers, then render MASTER. Save your project as an AEP.');
}catch(e){alert('Template error: '+e.toString()+' (line '+e.line+')');}finally{app.endUndoGroup();}
})();
