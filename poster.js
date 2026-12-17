// Original 999 × 540 drawing, rendered at twice scale for the Fox slide.
const ink='#40151b', cream='#fff5d8', red='#d83023', pink='#ff93a6'
export async function loadType() {
  await Promise.all(['400 90px Shrikhand','400 88px Anton','900 34px DM','700 21px DM'].map(font=>document.fonts.load(font)))
}

export function draw(canvas, shop, address, code, hour) {
  const g=canvas.getContext('2d')
  g.setTransform(2,0,0,2,0,0)
  g.lineJoin='round'; g.lineCap='round'
  function path(d,fill,stroke=ink,w=6) {
    const p=new Path2D(d)
    if(fill){g.fillStyle=fill;g.fill(p)}
    if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
  }
  function oval(x,y,r,h,color,outline=0,angle=0) {
    g.beginPath();g.ellipse(x,y,r,h,angle,0,2*Math.PI)
    g.fillStyle=color;g.fill()
    if(outline){g.lineWidth=outline;g.strokeStyle=ink;g.stroke()}
  }
  function label(text,x,y,font,color=ink,align='left',width=900) {
    g.textAlign=align;g.font=font;g.fillStyle=color;g.fillText(text,x,y,width)
  }
  function sparkle(x,y,k,color=cream){
    g.save();g.translate(x,y);g.scale(k,k)
    path('M0 -30 Q3 -3 22 0 Q3 3 0 30 Q-3 3 -22 0 Q-3 -3 0 -30',color,null)
    g.restore()
  }
  const kind=shop?.art
  const bg=({cone:'#ffce49',pizza:'#ffae97',taco:'#94d7bc'})[kind]||'#392137'
  g.fillStyle=bg;g.fillRect(0,0,999,540)
  g.save();g.translate(743,238)
  for(let i=0;i<30;i++){
    g.rotate(Math.PI/15)
    path('M0 0L-55 -1000L55 -1000Z','#fff4cd32',null)
  }
  g.restore()
  const light=g.createRadialGradient(708,247,35,708,247,520)
  light.addColorStop(0,'#fff4ce9e');light.addColorStop(1,'#fff4ce00')
  g.fillStyle=light;g.fillRect(0,0,999,540)
  for(let y=0;y<540;y+=7)for(let x=(y%2)*3;x<999;x+=7){
    const r=Math.max(0,1.75-Math.min(x,999-x,y,540-y)/98)
    if(r>.2)oval(x,y,r,r,'#6e13192e')
  }
  if(!shop){
    for(const [x,y,k] of [[85,110,.7],[528,439,.82],[680,95,.9],[919,400,1],[530,190,.5],[139,477,.5]])sparkle(x,y,k)
    oval(767,266,145,145,'#ffe589')
    oval(825,212,121,122,'#5a4045')
    path('M715 262q20 26 40 0 M814 262q20 26 40 0 M766 317q18 15 38 0',null,ink,8)
    label('No ad',61,242,'400 135px Shrikhand',cream)
    label('tonight.',61,362,'400 125px Shrikhand',cream)
    label('TOO CLOSE TO CLOSING TIME',70,425,'900 26px DM',cream)
    return
  }
  function feet(){
    oval(735,469,184,16,'#7a2e2836')
    path('M719 307 Q688 404 616 378 M759 317 Q766 403 832 414',null,ink,19)
    path('M633 356L611 345L594 391L619 401Z M811 431L831 441L853 398L828 387Z',cream)
    path('M622 353L607 396 M821 435L840 393',null,red,5)
    // A pair of high tops, one kicking up.
    path('M606 347Q578 336 561 311Q541 300 520 320Q499 339 521 365L564 415Q580 435 596 414L616 362Z',red)
    path('M516 324Q502 340 521 364L570 419Q584 432 596 414L598 405Q585 415 573 403L531 355Q518 343 525 320Z',cream,ink,4)
    path('M520 325Q533 298 560 312Q573 321 568 346Q551 357 527 351Z',cream,ink,4)
    path('M561 368L576 353 M573 380L587 366',null,cream,7)
    path('M821 444L843 391Q849 381 869 391L885 406Q912 386 938 397Q964 407 960 445L953 453L829 458Z',red)
    path('M902 399Q956 377 960 435L898 439Q891 413 902 399Z',cream,ink,5)
    path('M822 443Q874 451 960 432L961 450Q917 469 822 460Z',cream,ink,5)
    path('M866 423L879 410 M878 427L890 415',null,cream,7)
  }
  function hands(){
    path('M656 247Q578 312 547 229 M823 251Q903 289 925 191',null,ink,16)
    path('M527 248L563 237Q571 224 556 220Q574 182 558 175Q543 168 541 194Q512 154 494 165Q476 180 511 201Q479 190 480 208Q477 220 505 223Q486 239 520 237Q515 246 527 248Z',cream)
    path('M541 194Q542 208 535 211M520 237L556 220 M512 202L523 207',null,ink,4)
    path('M903 193Q911 172 896 160Q878 138 896 132Q905 128 917 146Q921 113 925 95Q929 74 944 83Q953 88 944 129Q969 112 970 134Q984 146 969 159Q971 178 943 190Q951 201 939 208L908 204Q897 201 903 193Z',cream)
    path('M917 146Q925 157 917 166 M944 129Q923 150 944 155Q945 174 969 159 M944 155L958 142 M903 193L943 190',null,ink,4)
  }
  function face(x,y){
    g.save();g.translate(x,y);g.rotate(-.12)
    for(const i of [-31,31]){
      oval(i,0,13,25,ink)
      oval(i+4,-10,4.5,7,cream)
      oval(i*2,32,16,8,'#e6544d')
    }
    path('M-43 27Q-14 48 45 20Q36 83 0 75Q-27 70 -43 27Z',ink,ink,5)
    path('M-17 61Q6 42 23 60Q9 86 -17 61Z',red,null)
    path('M-51 32Q-46 20 -34 21 M37 16Q47 14 52 24',null,ink,5)
    g.restore()
  }
  function iceCream(){
    path('M631 222L739 373Q747 384 753 367L818 209Z','#e58732')
    g.save();g.clip(new Path2D('M633 223L747 377L815 210Z'))
    for(let x=490;x<890;x+=32)path('M'+x+' 210l178 180M'+x+' 210l-145 180',null,'#ffbe57',6)
    g.restore()
    path('M601 211Q583 175 619 146Q631 98 680 94Q702 54 760 74Q803 66 822 112Q867 129 851 186Q884 211 853 235Q834 249 815 236Q814 286 796 280Q781 280 783 251Q749 270 733 250Q705 272 687 254Q661 278 634 247Q580 270 582 227Q585 215 601 211Z',pink)
    path('M604 206Q590 167 624 149Q623 161 640 161Q619 114 685 98Q695 107 722 101Q692 87 722 73Q757 66 778 95Q733 86 701 121Q646 124 655 180Q621 175 604 206Z','#ffd5c6',null)
    path('M600 210Q618 201 630 223 M640 143Q647 118 670 117 M796 104Q826 111 822 153 M817 225Q840 210 851 227',null,'#c84150',5)
    path('M682 87Q666 66 684 46Q699 29 716 41Q744 28 749 59Q752 79 730 92Q707 105 682 87Z',red)
    path('M710 49Q725 12 762 14',null,ink,6)
    oval(694,57,7,10,cream,0,.57)
    for(const [x,y] of [[657,129],[787,113],[625,189],[840,162],[703,119],[752,104],[667,216],[799,201],[766,237]])path('M'+x+' '+y+'l7 6',null,ink,6)
    face(739,162)
  }
  function taco(){
    g.save();g.translate(740,218);g.rotate(-.25)
    path('M-148 70C-220 -117 106 -206 167 21Q184 71 139 89L-113 105Z','#f49336')
    path('M-157 70Q-207 32 -172 2Q-195 -44 -148 -55Q-157 -92 -107 -91Q-112 -142 -52 -125Q-14 -178 22 -129Q77 -153 95 -103Q154 -117 146 -64Q181 -51 164 0Z','#459053')
    path('M-165 -12Q-143 -78 -111 -46L-79 -104L-47 -79L23 -113L56 -68L103 -89L144 -25Z',red)
    path('M-174 68C-157 -149 135 -156 171 59Q176 88 142 92L-152 98Q-182 96 -174 68Z','#ffbc34')
    path('M-160 50Q-121 -69 -17 -68',null,'#ffe17b',14)
    for(let j=0;j<15;j++)oval((j%2?-1:1)*(84+12*Math.cos(j)+j*3),-20+j*7,5,4,'#c56e2a')
    g.restore();face(742,200)
  }
  function pizza(){
    path('M583 142L748 368Q762 384 773 362L867 90Z','#ffbd41')
    path('M588 127Q714 56 863 80L773 346Q758 365 748 350L696 269Q694 300 682 295Q673 292 675 251Z','#ffda55')
    for(const [x,y] of [[659,169],[709,112],[809,133],[765,291],[697,227]])oval(x,y,26,25,red,4)
    path('M578 156Q545 130 576 102Q689 28 857 47Q898 50 886 88Q880 111 846 106Q738 88 618 153Q593 170 578 156Z','#d87031')
    path('M584 119Q660 57 831 66',null,'#ffb558',12)
    face(752,180)
  }
  for(const [x,y,k,c] of [[548,85,1.3],[831,53,.67],[916,327,1.4],[530,269,.64,red],[661,350,.46,red],[931,52,.5,red],[763,439,.57,red]])sparkle(x,y,k,c)
  path('M484 138l18 10M509 117l10 19M894 90l7 15M477 392l36 1M501 413l26 0',null,ink,5)
  feet();hands()
  if(kind==='cone')iceCream()
  else if(kind==='pizza')pizza()
  else taco()
  // Printed offer on the left of the slide.
  label(shop.name,52,94,'400 52px Shrikhand',ink,'left',418)
  label('$'+shop.off+' OFF',58,269,'400 183px Anton',ink,'left',400)
  label(shop.terms.toUpperCase(),59,342,'400 68px Anton',ink,'left',404)
  g.save();g.translate(58,370);g.rotate(-.028)
  path('M0 0H405V20Q380 36 405 52V74H0V52Q25 36 0 20Z',red,null)
  label('SAY “'+code+'”',203,52,'900 44px DM',cream,'center',342)
  g.restore()
  label(address,58,481,'900 29px DM',ink,'left',418)
  label('DEMO ONLY   /   '+hour.toUpperCase()+' EXIT   /   VOID',59,515,'900 19px DM',ink,'left',422)
}
