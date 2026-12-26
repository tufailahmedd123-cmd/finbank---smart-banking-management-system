const defaults=()=>({
  savings:{
    name:"Savings · DEMO-01",balance:32500
  },everyday:{
    name:"Everyday · DEMO-02",balance:17000
  }
});
let accounts=defaults(),history=[];
const $=id=>document.getElementById(id);
const money=v=>"Rs "+v.toLocaleString("en-US");
function render(){
   $("total").textContent=money(Object.values(accounts).reduce((a,b)=>a+b.balance,0));
  $("count").textContent=String(history.length).padStart(2,"0");
  $("accounts").replaceChildren(...Object.values(accounts).map(a=>{
    const row=document.createElement("div");
    row.className="account-row";
    const label=document.createElement("strong");
    label.textContent=a.name;
    const val=document.createElement("span");
    val.className="pill";
    val.textContent=money(a.balance);
    row.append(label,val);
    return row
  }));
  $("history").replaceChildren();
  if(!history.length){
    const row=document.createElement("tr"),cell=document.createElement("td");
    cell.colSpan=4;
    cell.textContent="No activity yet. Apply a simulation to begin.";
    row.append(cell);
    $("history").append(row)
  }
  history.slice().reverse().forEach(t=>{
    const row=document.createElement("tr");
    [t.ref,t.account,t.type,(t.type==="Deposit"?"+":"−")+money(t.amount)].forEach((v,i)=>{
      const td=document.createElement("td");
      td.textContent=v;
      if(i===3)td.className=t.type==="Deposit"?"positive":"negative";
      row.append(td)
    });
    $("history").append(row)
  })
}
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const key=$("account").value,type=$("type").value,n=Number($("amount").value),a=accounts[key];
  if(!Number.isSafeInteger(n)||n<1||n>1000000){
    $("status").textContent="Enter a positive whole-number amount.";
    return
  }
  if(type==="withdraw"&&n>a.balance){
    $("status").textContent="Insufficient simulated balance. Nothing was changed.";
    return
  }
  a.balance+=type==="deposit"?n:-n;
  history.push({
    ref:"SIM-"+String(history.length+1).padStart(3,"0"),
    account:a.name,
    type:type==="deposit"?"Deposit":"Withdrawal",
    amount:n
  });
  render();
  $("status").textContent="Simulation applied successfully."
});
$("reset").onclick=()=>{
  accounts=defaults();
  history=[];
  render();
  $("status").textContent="Demo reset."
};
render();
