/* A genuine spatial model attached to the image tracker. No prerecorded AR footage. */
AFRAME.registerComponent('nanhuo-shop',{
 init(){
 const T=AFRAME.THREE, root=new T.Group(); this.root=root;this.el.object3D.add(root);
 const mat=(c,rough=.83)=>new T.MeshStandardMaterial({color:c,roughness:rough,metalness:0});
 const M={wood:mat('#754332'),dark:mat('#392523'),pine:mat('#b48056'),red:mat('#ac453a'),roof:mat('#282526'),tile:mat('#48404a'),paper:mat('#f4e1b5'),blue:mat('#15139a'),white:mat('#fff6df'),gold:mat('#f4be44'),pastry:mat('#dfb47d'),sesame:mat('#5e4934'),skin:mat('#d69e70'),cloth:mat('#64868a'),black:mat('#35251e'),stone:mat('#bbb4a4')};
 const box=(parent,w,h,d,x,y,z,m)=>{const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),m);mesh.position.set(x,y,z);parent.add(mesh);return mesh};
 const cyl=(parent,rt,rb,h,x,y,z,m,seg=20)=>{let mesh=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg),m);mesh.position.set(x,y,z);parent.add(mesh);return mesh};
 const sphere=(parent,r,x,y,z,m)=>{let mesh=new T.Mesh(new T.SphereGeometry(r,16,12),m);mesh.position.set(x,y,z);parent.add(mesh);return mesh};
 const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
 function sign(parent,label,w,h,x,y,z,bg,fg){let c=document.createElement('canvas');c.width=1024;c.height=256;let g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.strokeStyle=fg;g.lineWidth=8;g.strokeRect(16,16,992,224);g.fillStyle=fg;g.font='bold 112px "Songti SC","Noto Serif CJK SC",serif';g.textAlign='center';g.textBaseline='middle';g.fillText(label,512,132,950);let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;let mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));mesh.position.set(x,y,z);parent.add(mesh);return mesh}
 function pastry(parent,x,y,z){const g=group(parent,x,y,z);box(g,.105,.045,.07,0,0,0,M.pastry);for(let j=0;j<9;j++){let dd=((j*37)%11)/110-.045, zz=((j*13)%7)/100-.03;sphere(g,.0038,dd,.023,zz,M.sesame)}return g}
 // A cutaway shop on a ceramic-grey plinth, open on the front.
 const building=group(root);this.building=building;
 box(building,1.06,.055,.78,0,.028,0,M.stone);box(building,.99,.04,.69,0,.075,0,M.wood);box(building,.91,.012,.50,0,.102,.08,M.paper);
 box(building,1,.75,.048,0,.44,-.33,M.wood);box(building,.046,.66,.68,-.48,.38,0,M.dark);box(building,.046,.66,.68,.48,.38,0,M.dark);
 // Timber uprights and lintels, open storefront, frame.
 for(let x of [-.49,-.27,.27,.49])box(building,.038,.77,.038,x,.46,.32,M.dark);
 box(building,1.04,.05,.055,0,.795,.32,M.dark);box(building,1.02,.12,.04,0,.68,.335,M.red);
 sign(building,'南 貨 舖',.68,.105,0,.68,.358,'#15139a','#f8e8b4');
 // Pitched roof, rows of tiled channels and ridge.
 let left=box(building,.59,.045,.34,-.255,.89,-.23,M.roof),right=box(building,.59,.045,.34,.255,.89,-.23,M.roof);left.rotation.z=.30;right.rotation.z=-.30;
 for(let k=0;k<9;k++){const px=-.42+k*.105, yy=.905+(.47-Math.abs(px))*.30;let tile=cyl(building,.018,.018,.34,px,yy,-.23,M.tile,10);tile.rotation.x=Math.PI/2}
 let ridge=cyl(building,.036,.036,.36,0,.995,-.23,M.dark);ridge.rotation.x=Math.PI/2;
 // Retail shelving: ceramic jars, wood drawers, folded papers.
 for(let y of [.23,.41,.59]){box(building,.82,.028,.13,0,y,-.235,M.pine);for(let k=0;k<5;k++){let x=-.32+k*.16;if(y>.4&&k%2===0){cyl(building,.045,.05,.11,x,y+.065,-.23,M.white);cyl(building,.047,.047,.015,x,y+.126,-.23,M.gold)}else{box(building,.12,.09,.10,x,y+.059,-.23,k%2?M.paper:M.pine)}}}
 // Counter, small sign, brass scale.
 box(building,.78,.27,.22,0,.21,.19,M.wood);box(building,.83,.045,.25,0,.365,.19,M.pine);
 for(let i=0;i<4;i++){box(building,.155,.17,.012,-.265+i*.176,.22,.306,M.dark);box(building,.13,.145,.013,-.265+i*.176,.22,.314,M.pine)}
 sign(building,'茶 食',.22,.09,0,.2,.325,'#754332','#fff0d4');
 const scale=group(building,-.24,.39,.15);box(scale,.13,.018,.1,0,.008,0,M.wood);cyl(scale,.012,.018,.13,0,.076,0,M.gold);const arm=box(scale,.19,.009,.009,0,.135,0,M.gold);this.scaleArm=arm;
 for(let xx of [-.08,.08]){cyl(scale,.002,.002,.07,xx,.10,0,M.gold,8);cyl(scale,.055,.037,.013,xx,.061,0,M.gold)}
 // Handcrafted miniature clerk.
 const clerk=group(building,.09,.39,-.02);
 cyl(clerk,.09,.115,.22,0,.13,0,M.cloth);sphere(clerk,.074,0,.294,0,M.skin);sphere(clerk,.076,0,.328,-.005,M.black);
 cyl(clerk,.074,.074,.033,0,.345,0,M.black);box(clerk,.035,.22,.012,0,.13,.091,M.paper);
 for(let x of [-.027,.027])sphere(clerk,.006,x,.30,.064,M.black);
 this.armL=group(clerk,-.087,.217,.007);let sleeve=cyl(this.armL,.031,.026,.14,0,-.065,0,M.cloth,12);sphere(this.armL,.024,0,-.145,0,M.skin);
 this.armR=group(clerk,.087,.217,.007);cyl(this.armR,.031,.026,.14,0,-.065,0,M.cloth,12);sphere(this.armR,.024,0,-.145,0,M.skin);
 // Separate actions: piece, paper, saucer. No digital object glued to camera position.
 this.piece=pastry(building,-.29,.45,.15);
 const wrap=group(building,.145,.41,.20);this.wrap=wrap;box(wrap,.21,.007,.16,0,0,0,M.paper);
 const fl=group(wrap,-.105,0,0);const fr=group(wrap,.105,0,0);box(fl,.105,.007,.16,.052,0,0,M.paper);box(fr,.105,.007,.16,-.052,0,0,M.paper);this.fl=fl;this.fr=fr;
 this.parcel=group(building,.19,.45,.17);box(this.parcel,.19,.075,.14,0,0,0,M.paper);box(this.parcel,.04,.079,.142,0,0,0,M.red);
 const dish=group(building,.29,.39,.16);cyl(dish,.115,.073,.022,0,.011,0,M.white,32);cyl(dish,.088,.088,.007,0,.024,0,M.blue,32);cyl(dish,.082,.082,.009,0,.029,0,M.white,32);this.dish=dish;
 this.dishPiece=pastry(dish,0,.057,0);this.dishCrumbs=group(dish);for(let j=0;j<8;j++)sphere(this.dishCrumbs,.005+(j%3)*.001,Math.sin(j*2.4)*(.064-j*.003),.043,Math.cos(j*2.4)*(.064-j*.003),M.pastry);
 // Two tiny red lanterns with visible gold tops.
 for(let x of [-.40,.40]){cyl(building,.028,.028,.012,x,.646,.37,M.gold);sphere(building,.038,x,.61,.37,M.red);cyl(building,.006,.006,.028,x,.562,.37,M.gold)}
 root.scale.setScalar(.67);this.stop();
 },
 start(){this.active=true;this.startAt=performance.now();this.step=-1;this.building.scale.setScalar(.03);this.piece.visible=true;this.piece.position.set(-.29,.45,.15);this.wrap.visible=false;this.parcel.visible=false;this.dish.visible=false;this.fl.rotation.z=0;this.fr.rotation.z=0;},
 stop(){this.active=false;this.building.scale.setScalar(1);},
 tick(){if(!this.active)return;
 const t=(performance.now()-this.startAt)/1000,clamp=(x)=>Math.max(0,Math.min(1,x)),ease=(x)=>{x=clamp(x);return x*x*(3-2*x)};
 this.building.scale.setScalar(.03+.97*ease(t/.9));
 this.armL.rotation.x=-.8*Math.sin(clamp(t/5)*Math.PI);this.armR.rotation.x=-1.15*Math.sin(clamp((t-3)/5)*Math.PI);this.scaleArm.rotation.z=.14*Math.sin(t*2.5)*clamp((5-t)/2);
 if(t<3.8){this.piece.position.set(-.29,.45+.045*Math.sin(clamp(t/3.8)*Math.PI),.15);this.wrap.visible=false;}
 else if(t<7.6){let u=ease((t-3.8)/1.5);this.piece.position.set(-.29+.435*u,.45+.075*Math.sin(Math.PI*u),.17);this.wrap.visible=true;}
 else if(t<10.5){this.fl.rotation.z=-Math.PI*.95*ease((t-7.6)/1.2);this.fr.rotation.z=Math.PI*.95*ease((t-8.4)/1.2);if(t>9.7){this.piece.visible=false;this.wrap.visible=false;this.parcel.visible=true;this.parcel.position.set(.19+.12*ease((t-9.7)/.8),.45,.17+.15*ease((t-9.7)/.8));}}
 else{this.parcel.visible=false;this.dish.visible=true;this.dish.scale.setScalar(ease((t-10.5)/.8));}
 let idx=t<3.8?0:t<7.6?1:t<10.5?2:3;
 if(idx!==this.step){this.step=idx;let a=[['01 / 称量','从前的南货铺','客人按需要称买糕点。'],['02 / 包纸','一张纸，把糕点带走','散装糕点称好，再用纸包起。'],['03 / 递给客人','点心也是人情','糕点常配茶食用，也用于待客和赠礼。'],['04 / 今日餐桌','麻酥糖配小碟','酥松的点心容易掉屑，配小碟更方便。']][idx];window.setPastryStory?.(...a)}
 if(t>14)this.active=false;
 }
});
