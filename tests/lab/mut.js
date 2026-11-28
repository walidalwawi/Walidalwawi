(()=>{
var P=S.project,pg=P.pages,C=function(o){return JSON.parse(JSON.stringify(o));};
var tText=C(pg.hnb4ahmi.els[0]),tPlain=C(pg.hnb4ahmi),tBlog=C(pg.blgart01),tPost=C(pg.hbyuk2gw),tSheet=C(P.site.sheets[1]);
var tImg=null;Object.keys(pg).forEach(function(k){pg[k].els.forEach(function(e){if(!tImg&&e.type==="image")tImg=C(e);});});
var tInfo=C(tPost.els.filter(function(e){return e.type==="postinfo";})[0]);
function text(id,html){var t=C(tText);t.id=id;t.props.html=html;t.d={x:0,y:0,w:12,h:10};t.m=null;t.own={x:0,w:10,xm:0,wm:6};return t;}
function image(id,file,alt,y){var t=C(tImg);t.id=id;t.props.file=file;t.props.alt=alt;t.props.caption="";t.props.assetId="live";t.d={x:0,y:y||12,w:12,h:20};t.m=null;t.own={x:0,w:10};return t;}
function page(id,title,slug,els,extra){var q=C(tPlain);q.id=id;q.title=title;q.h1="";q.slug=slug;q.desc="";q.section="";q.els=els;q.box={};q.mode="sheet";q.ownLayout=true;q.colset={cols:1,align:"spread",spans:[12],colsM:"",gutter:30,gutterM:20};Object.keys(extra||{}).forEach(function(k){q[k]=extra[k];});return q;}
function post(id,title,slug,html,file){var q=C(tPost);q.id=id;q.title=title;q.h1="";q.slug=slug;q.desc="";q.parent="labnotes";q.box={};var i=C(tInfo);i.id="pi"+id;q.els=[i,text("tx"+id,html),image("im"+id,file,"Placeholder drawing of five frames on a line",12)];return q;}
function sheet(id,name,pages,o){var k=C(tSheet);k.id=id;k.name=name;k.pages=pages;k.main=pages[0];k.axis="y";k.pin="";k.box={mt:"",mb:"",ml:"",mr:"",mtM:"0",mbM:"0",mlM:"0",mrM:"0"};k.shadow="soft";Object.keys(o).forEach(function(x){k[x]=o[x];});return k;}
var blog=C(tBlog);blog.id="labnotes";blog.title="Notes";blog.slug="";blog.desc="";blog.section="";blog.els[0].id="labnotesel";blog.els[0].props.cols=2;blog.box={};
var np={mnu0sh01:pg.mnu0sh01,wt3x1lay:pg.wt3x1lay,labnotes:blog};
var posts=[
post("labp1","Thin tracing paper","thin-tracing","<p>You are reading a post. A post never lies on a sheet. It opens underneath, and the sheet that holds its blog steps back to a narrow strip at the top. Tap that strip to return to the blog.</p><p>The Notes sheet above is thin tracing paper: the slider sits near its start, so what lies under it shows through almost clearly.</p>","lab-1.webp"),
post("labp2","Thick tracing paper","thick-tracing","<p>Open the menu and choose Sheet page. That sheet is thick tracing paper: the slider is at its middle, half see-through with a full blur. Whatever is under it turns into soft shapes.</p><p>This post is the kind of thing you will see through it.</p>","lab-2.webp"),
post("labp3","Solid paper","solid-paper","<p>Open the menu and choose Solid sheet. That sheet has the slider at its end. Nothing shows through it and it needs no blur.</p><p>A solid sheet behaves exactly like the others. Only the paper is different.</p>","lab-3.webp"),
post("labp4","Two pages on one sheet","two-pages","<p>A sheet holds one or two pages. With two, the sheet slides sideways or up and down between them, and both pages share the same paper and the same edges.</p><p>Open Sheet page, then Card page, and watch the same sheet slide across.</p>","lab-4.webp")];
posts.forEach(function(q){np[q.id]=q;});
np.laba=page("laba","Sheet page","sheet-page",[text("txlaba","<p>This page lies on a sheet called Pair. It has no look of its own, so it simply is the sheet: thick tracing paper, edge to edge.</p><p>The same sheet carries a second page. Open the menu and choose Card page. The sheet slides sideways to it, and this page slides out with it.</p><p>Scroll this page to its end and back. It stops dead at both edges.</p><p>Filler so the page is long enough to scroll. Paper is one rectangle. It has one scroll, one set of edges and one stock. Pages share the edges. A sheet is as long as its longest page.</p><p>More filler. Sheets only move in straight lines. Higher paper covers lower paper. Opening a page slides its own sheet to it, and the sheets above it step back.</p><p>Last lines of filler. Anything that must stay still while paper moves belongs to the window, never to a sheet.</p>")]);
np.labb=page("labb","Card page","card-page",[text("txlabb","<p>This is a card. It lies on the same Pair sheet as Sheet page, but it has its own look: its own colour, solid paper, rounded corners, a shadow, and a margin all round.</p><p>Around the card you can still see the sheet it lies on, and through that sheet whatever is underneath.</p><p>Use a card when one page should stand out from the paper it shares.</p>")],{mode:"card",box:{card:"#fff3c4",cardA:0,blur:0,radius:14,shadow:"soft",mt:"8%",mb:"8%",ml:"8%",mr:"8%",mtM:"4%",mbM:"4%",mlM:"4%",mrM:"4%",pl:"28",pr:"28"}});
np.labs=page("labs","Solid sheet","solid-sheet",[text("txlabs","<p>This page lies on a sheet of solid paper. The Paper slider is at its end, so nothing underneath shows through.</p><p>It is the lowest sheet in the stack. When it opens, the sheets above it slide away, and they come back when you open one of their pages.</p><p>The strip with the word Index never leaves the window. It is the pinned page of the Cover sheet, the sheet on top of everything. Tap Index to slide the menu in.</p>")]);
np.labp=page("labp","Plain page","plain-page",[text("txlabp","<p>This page lies on no sheet. It sits underneath everything, on the ground, and only one such page shows at a time.</p><p>When it opened, every sheet above slid out of the window. Only the pinned Index strip stayed.</p><p>Posts open in this same place, underneath. The difference is that a blog sheet can leave a strip behind for its own posts.</p>")],{mode:"card"});
P.pages=np;
P.order=["mnu0sh01","wt3x1lay","labnotes","labp1","labp2","labp3","labp4","laba","labb","labs","labp"];
P.site.sheets=[P.site.sheets[0],
sheet("labk1","Notes",["labnotes"],{alpha:85,blur:6,color:"#ffffff",out:"posts",rest:"open"}),
sheet("labk2","Pair",["laba","labb"],{alpha:48,blur:24,color:"#f1ede0",out:"hide",rest:"open",axis:"x"}),
sheet("labk3","Solid",["labs"],{alpha:0,blur:0,color:"#e6e0d0",out:"hide",rest:"open"})];
P.site.menus[0].items=["labnotes","laba","labb","labs","labp"].map(function(id,i){return{id:"lm"+i,type:"page",page:id,label:""};});
P.site.name="Sheets lab";P.name="Sheets lab";P.site.layers.about="";P.site.pubDot=2;
try{if(typeof normalizeProject==="function")normalizeProject(P);}catch(e){}
try{if(typeof sheetFix==="function")sheetFix(P);}catch(e){}
try{if(typeof homeSync==="function")homeSync();}catch(e){}
return Object.keys(P.pages).map(function(k){return k+":"+P.pages[k].slug;}).join(" ")+" | "+P.site.sheets.map(function(k){return k.name+"["+k.pages.join(",")+"]"+k.rest+"/"+k.out+"/"+k.axis;}).join(" ");
})()
