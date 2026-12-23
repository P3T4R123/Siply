(() => {
  const tuples = [
    ["Kava","Espresso",150,166,"☕"],["Kava","Cappuccino",200,110,"☕"],["Kava","Macchiato",180,95,"☕"],["Kava","Bijela kava",230,70,"🥛"],
    ["Topli napitci","Čaj",170,48,"🍵"],["Topli napitci","Topla čokolada",250,32,"🍫"],
    ["Sokovi","Coca-Cola",260,84,"🥤"],["Sokovi","Fanta",260,56,"🍊"],["Sokovi","Cedevita",220,49,"🍋"],["Sokovi","Prirodni sok",290,4,"🧃"],
    ["Pivo","Ožujsko 0,5 l",300,76,"🍺"],["Pivo","Karlovačko 0,5 l",300,67,"🍺"],["Pivo","Radler",280,28,"🍋"],
    ["Voda","Jana 0,33 l",180,64,"💧"],["Voda","Jamnica 0,25 l",190,81,"💧"],
    ["Vino","Graševina 0,2 l",320,24,"🥂"],["Vino","Frankovka 0,2 l",350,19,"🍷"],
    ["Kokteli","Mojito",650,17,"🍹"],["Kokteli","Aperol Spritz",650,12,"🍊"],["Žestoka pića","Rakija 0,03 l",230,3,"🥃"],
  ];
  state.products = tuples.map(([categoryName,name,priceCents,stockQuantityUnits,emoji],i)=>({id:"prod-"+i,categoryId:categoryName,categoryName,name,priceCents,stockQuantityUnits,emoji,isActive:true,sortOrder:i,accentColor:0,imageDataUrl:""}));
  state.members = [
    {id:"admin",uid:"admin",name:"Admin",role:"admin",canUseHouseAccount:true,canUseMusic:true},
    {id:"ana",uid:"ana",name:"Ana",role:"waiter",canUseHouseAccount:true,canUseMusic:false},
    {id:"marko",uid:"marko",name:"Marko",role:"waiter",canUseHouseAccount:false,canUseMusic:false},
    {id:"luka",uid:"luka",name:"Luka",role:"waiter",canUseHouseAccount:true,canUseMusic:true}
  ];
  let seed=711;
  function rand(n){seed=(seed*1664525+1013904223)>>>0;return seed%n;}
  const item=(index,qty)=>{const p=state.products[index];return {cloudProductId:p.id,productId:p.id,name:p.name,quantity:qty,lineTotalCents:p.priceCents*qty}};
  const base=new Date(); base.setHours(8,0,0,0);
  state.receipts=Array.from({length:126},(_,i)=>{
    const m=state.members[1+rand(3)];
    const items=[item(rand(tuples.length),1+rand(3)),item(rand(tuples.length),1+rand(2))];
    if(rand(3)===0)items.push(item(rand(tuples.length),1));
    return {id:"receipt-"+i,receiptNumber:"S-"+String(i+1).padStart(4,"0"),waiterId:m.uid,waiterName:m.name,role:m.role,createdAt:base.getTime()+rand(720)*60000,totalCents:items.reduce((s,x)=>s+x.lineTotalCents,0),note:i%29===0?"Na račun kuće":i%43===0?"Muzika": "",items};
  });
  const orders = [[[0,2],[1,1],[9,1]],[[10,2],[12,1]],[[17,2],[18,1]],[[2,2],[4,1]],[[6,2],[13,1]],[[3,1],[5,1],[7,2]]];
  state.orders=orders.map((order,i)=>{const m=state.members[1+i%3],items=order.map(([p,q])=>item(p,q));return {id:"order-"+i,orderNumber:"N-"+String(41+i).padStart(3,"0"),waiterId:m.uid,waiterName:m.name,createdAt:Date.now()-(i*4+2)*60000,completed:i>3,completedAt:i>3?Date.now()-i*60000:0,totalCents:items.reduce((s,x)=>s+x.lineTotalCents,0),note:i===2?"Na račun kuće":"",items};});
  const qs=new URLSearchParams(location.search);
  state.userRole=qs.get("mode")==="waiter"?"waiter":"admin";
  state.currentMember=state.members[state.userRole==="admin"?0:1];
  state.user={uid:state.currentMember.uid};
  state.cafeName="Siply Demo Café";
  els.cafeName.textContent=state.cafeName;
  els.settingsInfo.textContent="Demo podaci — bez povezivanja s Firebaseom.";
  document.querySelector(".topbar .eyebrow").textContent="DEMO • SIPLY";
  setDefaultDates(); showAdmin(); applyRoleUi(); renderAll();
  const tab=qs.get("tab")||"dashboard"; switchTab(state.userRole==="waiter"?"pos":tab);
  if(tab==="pos"||state.userRole==="waiter"){addToCart("prod-0");addToCart("prod-0");addToCart("prod-1");addToCart("prod-6");}
})();
