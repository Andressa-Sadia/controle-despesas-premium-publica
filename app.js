"use strict";

const STORAGE_KEY = "controle-despesas-premium:v1";
const CATEGORIES = ["Alimentação","Transporte","Moradia","Contas","Saúde","Lazer","Compras","Outros"];
const CATEGORY_ICONS = {"Alimentação": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 3v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3\"/><path d=\"M6 3v18\"/><path d=\"M18 3c-1.7 1.2-2.5 3.4-2.5 6 0 2 1 3 2.5 3v9\"/></svg>", "Transporte": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 16 6.5 8.5A2 2 0 0 1 8.5 7h7a2 2 0 0 1 2 1.5L19 16\"/><path d=\"M4 16h16v3h-2.5\"/><path d=\"M4 19h2.5\"/><circle cx=\"7.5\" cy=\"17.5\" r=\"1.6\"/><circle cx=\"16.5\" cy=\"17.5\" r=\"1.6\"/><path d=\"M9.1 17.5h5.8\"/></svg>", "Moradia": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m3 11 9-7 9 7\"/><path d=\"M5.5 9.5V21h13V9.5\"/><path d=\"M9.5 21v-6h5v6\"/></svg>", "Contas": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 2h12v20l-2-1.5L14 22l-2-1.5L10 22l-2-1.5L6 22z\"/><path d=\"M9 7h6M9 11h6M9 15h4\"/></svg>", "Saúde": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 21s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 12C19.5 16.4 12 21 12 21z\"/><path d=\"M12 8v6M9 11h6\"/></svg>", "Lazer": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"m10 9.5 5 2.5-5 2.5z\"/></svg>", "Compras": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 8h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z\"/><path d=\"M8.5 10V6a3.5 3.5 0 0 1 7 0v4\"/></svg>", "Outros": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z\"/></svg>"};
const PAYMENTS = ["Pix","Cartão","Dinheiro","Boleto","Outro"];
const INCOME_CATEGORIES = ["Salário","Freelance","Vendas","Reembolso","Outros"];
const INCOME_ICONS = {"Salário": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"6\" width=\"18\" height=\"13\" rx=\"3\"/><path d=\"M3 10h18\"/><circle cx=\"16.8\" cy=\"14.5\" r=\"1\"/></svg>", "Freelance": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4.5\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M2 20h20M10 9l-2 2 2 2M14 9l2 2-2 2\"/></svg>", "Vendas": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z\"/><circle cx=\"8\" cy=\"8\" r=\"1.6\"/></svg>", "Reembolso": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5v6h6\"/><path d=\"M4.5 11a8 8 0 1 1-1 5\"/><path d=\"M12 8v5l3 2\"/></svg>", "Outros": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 6.5v11M15 8.5c-.7-1-1.7-1.4-3-1.4-1.7 0-3 .9-3 2.2 0 3 6.2 1.6 6.2 4.3 0 1.4-1.4 2.3-3.2 2.3-1.4 0-2.6-.6-3.3-1.7\"/></svg>"};

const $ = (id) => document.getElementById(id);
const els = {
  monthTitle:$("monthTitle"), monthTotal:$("monthTotal"), monthCount:$("monthCount"),
  paidTotal:$("paidTotal"), pendingTotal:$("pendingTotal"), dailyAverage:$("dailyAverage"),
  paidBarFill:$("paidBarFill"), categoryChart:$("categoryChart"), budgetList:$("budgetList"),
  expenseList:$("expenseList"), emptyState:$("emptyState"), searchInput:$("searchInput"),
  clearFilterBtn:$("clearFilterBtn"), dialog:$("expenseDialog"), form:$("expenseForm"),
  dialogTitle:$("dialogTitle"), expenseId:$("expenseId"), amount:$("expenseAmount"),
  description:$("expenseDescription"), category:$("expenseCategory"), payment:$("expensePayment"),
  date:$("expenseDate"), paid:$("expensePaid"), deleteBtn:$("deleteExpenseBtn"),
  budgetCategory:$("budgetCategory"), budgetAmount:$("budgetAmount"), toast:$("toast"), entryType:$("entryType"), paidLabel:$("paidLabel")
};

let state = loadState();
let currentMonth = monthKey(new Date());
let activeCategory = "";
let viewMode = "month";
let dashPeriod = 6;
let toastTimer = null;

function defaultState(){ return {expenses:[], incomes:[], budgets:{}, theme:"light"}; }
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      expenses:Array.isArray(parsed.expenses) ? parsed.expenses.filter(validExpense) : [],
      incomes:Array.isArray(parsed.incomes) ? parsed.incomes.filter(validIncome) : [],
      budgets:parsed.budgets && typeof parsed.budgets === "object" ? parsed.budgets : {},
      theme:parsed.theme === "dark" ? "dark" : "light"
    };
  }catch{ return defaultState(); }
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function validExpense(e){
  return e && typeof e.id === "string" && typeof e.description === "string" &&
    Number.isInteger(e.amountCents) && e.amountCents > 0 &&
    CATEGORIES.includes(e.category) && PAYMENTS.includes(e.paymentMethod) &&
    /^\d{4}-\d{2}-\d{2}$/.test(e.date) && typeof e.paid === "boolean";
}
function validIncome(e){
  return e && typeof e.id === "string" && typeof e.description === "string" &&
    Number.isInteger(e.amountCents) && e.amountCents > 0 &&
    INCOME_CATEGORIES.includes(e.category) && PAYMENTS.includes(e.paymentMethod) &&
    /^\d{4}-\d{2}-\d{2}$/.test(e.date) && typeof e.received === "boolean";
}
function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,9); }
function pad(n){ return String(n).padStart(2,"0"); }
function dateKey(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function monthKey(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}`; }
function parseDateKey(key){ const [y,m,d]=key.split("-").map(Number); return new Date(y,m-1,d); }
function addMonths(month, delta){
  const [y,m]=month.split("-").map(Number);
  const d=new Date(y,m-1+delta,1);
  return monthKey(d);
}
function addMonthsToDate(key, delta){
  const d=parseDateKey(key);
  const day=d.getDate();
  d.setDate(1); d.setMonth(d.getMonth()+delta);
  const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
  d.setDate(Math.min(day,last));
  return dateKey(d);
}
function money(cents){
  return (cents/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}
function parseMoneyToCents(value){
  if(typeof value !== "string") return null;
  let v=value.trim().replace(/[R$\s]/g,"");
  if(!v) return null;
  if(v.includes(",")) v=v.replace(/\./g,"").replace(",",".");
  const n=Number(v);
  if(!Number.isFinite(n) || n<=0) return null;
  return Math.round(n*100);
}
function centsToInput(cents){ return (cents/100).toFixed(2).replace(".",","); }
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function monthExpenses(){ return state.expenses.filter(e=>e.date.startsWith(currentMonth)); }
function monthIncomes(){ return state.incomes.filter(e=>e.date.startsWith(currentMonth)); }
function visibleExpenses(){
  const q=els.searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const match=e=>!q || e.description.toLocaleLowerCase("pt-BR").includes(q) || e.category.toLocaleLowerCase("pt-BR").includes(q);
  const ex=monthExpenses().filter(e=>!activeCategory || e.category===activeCategory).filter(match).map(e=>({...e,kind:"expense"}));
  const inc=activeCategory ? [] : monthIncomes().filter(match).map(e=>({...e,kind:"income"}));
  return [...ex,...inc].sort((a,b)=>b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}
function showToast(message){
  els.toast.textContent=message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>els.toast.classList.remove("show"),2600);
}

function render(){
  document.documentElement.dataset.theme=state.theme;
  $("themeBtn").textContent=state.theme==="dark" ? "☀️" : "🌙";
  const [y,m]=currentMonth.split("-").map(Number);
  const monthDate=new Date(y,m-1,1);
  els.monthTitle.textContent=monthDate.toLocaleDateString("pt-BR",{month:"long",year:"numeric"});

  const expenses=monthExpenses();
  const total=expenses.reduce((s,e)=>s+e.amountCents,0);
  const paid=expenses.filter(e=>e.paid).reduce((s,e)=>s+e.amountCents,0);
  const pending=total-paid;
  const daysInMonth=new Date(y,m,0).getDate();
  const isCurrent=currentMonth===monthKey(new Date());
  const divisor=isCurrent ? Math.max(1,new Date().getDate()) : daysInMonth;

  els.monthTotal.textContent=money(total);
  els.monthCount.textContent=expenses.length===0 ? "Nenhum lançamento" :
    `${expenses.length} lançamento${expenses.length>1?"s":""} neste mês`;
  els.paidTotal.textContent=money(paid);
  els.pendingTotal.textContent=money(pending);
  els.dailyAverage.textContent=money(Math.round(total/divisor));
  els.paidBarFill.style.width=total ? `${Math.round(paid/total*100)}%` : "0%";
  els.clearFilterBtn.hidden=!activeCategory;
  const incomes=monthIncomes();
  const incomeTotal=incomes.reduce((sum,e)=>sum+e.amountCents,0);
  const received=incomes.filter(e=>e.received).reduce((sum,e)=>sum+e.amountCents,0);
  $("incomeTotal").textContent=money(incomeTotal);
  $("receivableTotal").textContent=money(incomeTotal-received);
  const balance=incomeTotal-total;
  $("monthBalance").textContent=money(balance);
  document.querySelector(".hero-saldo").classList.toggle("negative",balance<0);
  const pctPaid=total ? Math.round(paid/total*100) : 0;
  $("donutPct").textContent=pctPaid+"%";
  $("donutFg").style.strokeDashoffset=String(326.7*(1-pctPaid/100));
  $("monthView").hidden=viewMode!=="month";
  $("dashboardView").hidden=viewMode!=="dashboard";
  $("receitasView").hidden=viewMode!=="receitas";
  document.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===viewMode));
  if(viewMode==="dashboard") renderDashboard();
  if(viewMode==="receitas") renderReceitas(incomes,incomeTotal,received);

  renderCategories(expenses,total);
  renderBudgets(expenses);
  renderList();
}

function categoryTotals(expenses){
  const map=Object.fromEntries(CATEGORIES.map(c=>[c,0]));
  expenses.forEach(e=>{ map[e.category]+=e.amountCents; });
  return map;
}
function renderReceitas(incomes,incomeTotal,received){
  const pending=incomeTotal-received;
  $("recTotal").textContent=money(incomeTotal);
  $("recReceived").textContent=money(received);
  $("recPending").textContent=money(pending);
  const all=[...state.incomes].sort((a,b)=>a.date.localeCompare(b.date));
  const rows=all.filter(e=>!e.received || e.date.slice(0,7)===currentMonth);
  $("receitasList").innerHTML=rows.length ? rows.map(e=>`
    <article class="expense income" data-id="${escapeHtml(e.id)}">
      <div class="cat-icon" data-cat="${escapeHtml(e.category)}" data-kind="income" aria-hidden="true">${INCOME_ICONS[e.category]}</div>
      <div class="expense-main"><strong>${escapeHtml(e.description)}</strong>
      <div class="expense-meta"><span>${escapeHtml(e.category)}</span><span>·</span><span>${parseDateKey(e.date).toLocaleDateString("pt-BR")}</span>${dueBadge({...e,kind:"income"})}</div></div>
      <div class="expense-side"><span class="amount">+ ${money(e.amountCents)}</span>
      <span class="row-actions">${e.received?"":`<button type="button" class="mini-btn pay" data-rec-pay="${escapeHtml(e.id)}">✓ Receber</button>`}<button type="button" class="mini-btn" data-rec-edit="${escapeHtml(e.id)}">Editar</button></span></div>
    </article>`).join("") : '<p class="hint">Nenhuma receita neste mês e nada a receber. Toque em ＋ Receita para lançar.</p>';
  $("receitasList").querySelectorAll("[data-rec-pay]").forEach(b=>b.addEventListener("click",()=>markPaid(b.dataset.recPay,"income")));
  $("receitasList").querySelectorAll("[data-rec-edit]").forEach(b=>b.addEventListener("click",()=>openDialog(b.dataset.recEdit,"income")));
}

function renderCategories(expenses,total){
  const totals=categoryTotals(expenses);
  const rows=CATEGORIES.filter(c=>totals[c]>0).sort((a,b)=>totals[b]-totals[a]);
  if(!rows.length){
    els.categoryChart.innerHTML='<p class="hint">Sem gastos neste mês. Quando lançar, o gráfico aparece aqui.</p>';
    return;
  }
  els.categoryChart.innerHTML=rows.map(cat=>{
    const pct=total ? Math.round(totals[cat]/total*100) : 0;
    return `<button type="button" class="category-row ${activeCategory===cat?"active":""}" data-category="${escapeHtml(cat)}" aria-pressed="${activeCategory===cat}">
      <span class="category-meta"><span><span class="cat-chip" data-cat="${escapeHtml(cat)}">${CATEGORY_ICONS[cat]}</span>${escapeHtml(cat)}<span class="pct-badge">${pct}%</span></span><span>${money(totals[cat])}</span></span>
      <span class="bar"><span style="width:${pct}%"></span></span>
    </button>`;
  }).join("");
  els.categoryChart.querySelectorAll("[data-category]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      activeCategory=activeCategory===btn.dataset.category ? "" : btn.dataset.category;
      render();
    });
  });
}

function renderBudgets(expenses){
  const totals=categoryTotals(expenses);
  const cats=CATEGORIES.filter(c=>Number(state.budgets[c])>0);
  if(!cats.length){
    els.budgetList.innerHTML='<p class="hint">Nenhum orçamento definido. Defina um limite por categoria abaixo.</p>';
    return;
  }
  els.budgetList.innerHTML=cats.map(cat=>{
    const limit=Number(state.budgets[cat]);
    const spent=totals[cat]||0;
    const pct=Math.min(100,Math.round(spent/limit*100));
    const over=spent>limit;
    return `<div class="budget-row">
      <div class="category-meta"><span><span class="cat-chip" data-cat="${escapeHtml(cat)}">${CATEGORY_ICONS[cat]}</span>${escapeHtml(cat)}</span><span>${money(spent)} de ${money(limit)}</span></div>
      <div class="bar ${over?"over":""}"><span style="width:${pct}%"></span></div>
      <p class="hint">${over ? `⚠️ Passou ${money(spent-limit)} do limite` : `Restam ${money(limit-spent)} (${pct}% usado)`}</p>
    </div>`;
  }).join("");
}

function dueBadge(expense){
  if(expense.kind==="income"){
    if(expense.received) return '<span class="badge received">Recebido</span>';
    const t=parseDateKey(dateKey(new Date())), d=parseDateKey(expense.date);
    const diff=Math.round((d-t)/86400000);
    if(diff<0) return `<span class="badge overdue">A receber há ${Math.abs(diff)} dia${Math.abs(diff)>1?"s":""}</span>`;
    if(diff===0) return '<span class="badge pending">Recebe hoje</span>';
    return `<span class="badge pending">A receber em ${diff} dia${diff>1?"s":""}</span>`;
  }
  if(expense.paid) return '<span class="badge paid">Pago</span>';
  const today=parseDateKey(dateKey(new Date()));
  const due=parseDateKey(expense.date);
  const diff=Math.round((due-today)/86400000);
  if(diff<0) return `<span class="badge overdue">Vencido há ${Math.abs(diff)} dia${Math.abs(diff)>1?"s":""}</span>`;
  if(diff===0) return '<span class="badge pending">Vence hoje</span>';
  if(diff===1) return '<span class="badge pending">Vence amanhã</span>';
  return `<span class="badge pending">Vence em ${diff} dias</span>`;
}

function renderList(){
  const expenses=visibleExpenses();
  els.emptyState.hidden=expenses.length>0;
  if(!expenses.length){
    els.expenseList.innerHTML = (activeCategory || els.searchInput.value.trim())
      ? '<p class="hint">Nenhum lançamento encontrado com esse filtro/busca.</p>' : "";
    els.emptyState.hidden=!!(activeCategory || els.searchInput.value.trim());
    return;
  }
  const groups=new Map();
  expenses.forEach(e=>{
    if(!groups.has(e.date)) groups.set(e.date,[]);
    groups.get(e.date).push(e);
  });
  els.expenseList.innerHTML=[...groups.entries()].map(([date,items])=>{
    const label=parseDateKey(date).toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"short"});
    return `<div class="day-title">${escapeHtml(label)}</div>` + items.map(e=>`
      <article class="expense ${e.kind}" data-id="${escapeHtml(e.id)}" data-kind="${e.kind}">
        <div class="cat-icon" data-cat="${escapeHtml(e.category)}" data-kind="${e.kind}" aria-hidden="true">${e.kind==="income" ? INCOME_ICONS[e.category] : CATEGORY_ICONS[e.category]}</div>
        <div class="expense-main">
          <strong>${escapeHtml(e.description)}</strong>
          <div class="expense-meta"><span>${escapeHtml(e.category)}</span><span>·</span><span>${escapeHtml(e.paymentMethod)}</span>${dueBadge(e)}</div>
        </div>
        <div class="expense-side">
          <span class="amount">${e.kind==="income" ? "+" : "−"} ${money(e.amountCents)}</span>
          <span class="row-actions">
            ${e.kind==="income" ? (e.received ? "" : `<button type="button" class="mini-btn pay" data-action="pay">✓ Receber</button>`) : (e.paid ? "" : `<button type="button" class="mini-btn pay" data-action="pay">✓ Pagar</button>`)}
            <button type="button" class="mini-btn" data-action="repeat" title="Repetir no mês seguinte">↻ Mês que vem</button>
            <button type="button" class="mini-btn" data-action="edit">Editar</button>
          </span>
        </div>
      </article>`).join("");
  }).join("");

  els.expenseList.querySelectorAll(".expense").forEach(row=>{
    const id=row.dataset.id;
    const kind=row.dataset.kind;
    row.querySelector('[data-action="edit"]').addEventListener("click",()=>openDialog(id,kind));
    row.querySelector('[data-action="repeat"]').addEventListener("click",()=>repeatExpense(id,kind));
    const pay=row.querySelector('[data-action="pay"]');
    if(pay) pay.addEventListener("click",()=>markPaid(id,kind));
  });
}

function fillSelect(select, options){
  select.innerHTML=options.map(o=>`<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join("");
}
function syncEntryType(){
  const income=els.entryType.value==="income";
  fillSelect(els.category, income ? INCOME_CATEGORIES : CATEGORIES);
  els.paidLabel.textContent=income ? "Já foi recebido" : "Já está pago";
  if(!els.expenseId.value) els.dialogTitle.textContent=income ? "Lançar receita" : "Lançar gasto";
}
function openDialog(id,kind){
  const isIncome=kind==="income";
  const expense=id ? (isIncome ? state.incomes : state.expenses).find(e=>e.id===id) : null;
  els.entryType.value=isIncome ? "income" : "expense";
  els.entryType.disabled=!!expense;
  syncEntryType();
  els.dialogTitle.textContent=expense ? (isIncome ? "Editar receita" : "Editar gasto") : (isIncome ? "Lançar receita" : "Lançar gasto");
  els.expenseId.value=expense ? expense.id : "";
  els.amount.value=expense ? centsToInput(expense.amountCents) : "";
  els.description.value=expense ? expense.description : "";
  els.category.value=expense ? expense.category : (isIncome ? "Salário" : "Outros");
  els.payment.value=expense ? expense.paymentMethod : "Pix";
  els.date.value=expense ? expense.date : dateKey(new Date());
  els.paid.checked=expense ? (isIncome ? expense.received : expense.paid) : els.date.value<=dateKey(new Date());
  els.deleteBtn.hidden=!expense;
  if(typeof els.dialog.showModal==="function") els.dialog.showModal();
  else els.dialog.setAttribute("open","");
  setTimeout(()=>els.amount.focus(),50);
}
function closeDialog(){
  if(els.dialog.open && typeof els.dialog.close==="function") els.dialog.close();
  else els.dialog.removeAttribute("open");
}
function markPaid(id,kind){
  if(kind==="income"){
    const e=state.incomes.find(x=>x.id===id);
    if(!e) return;
    e.received=true; saveState(); render(); showToast("Marcado como recebido 💰");
    return;
  }
  const e=state.expenses.find(x=>x.id===id);
  if(!e) return;
  e.paid=true; saveState(); render(); showToast("Marcado como pago ✅");
}
function repeatExpense(id,kind){
  const list=kind==="income" ? state.incomes : state.expenses;
  const e=list.find(x=>x.id===id);
  if(!e) return;
  const copy=kind==="income" ? {...e,id:uid(),date:addMonthsToDate(e.date,1),received:false}
                            : {...e,id:uid(),date:addMonthsToDate(e.date,1),paid:false};
  list.push(copy); saveState(); render();
  showToast(`Repetido para ${parseDateKey(copy.date).toLocaleDateString("pt-BR")} ↻`);
}

function download(filename, content, type){
  const blob=new Blob([content],{type});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url; a.download=filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),500);
}
function csvCell(v){ return `"${String(v).replace(/"/g,'""')}"`; }
function exportCsv(){
  const rows=[["Data","Tipo","Descrição","Categoria","Forma de pagamento","Situação","Valor (R$)"]];
  const all=[...state.expenses.map(e=>({...e,_t:"Despesa",_s:e.paid?"Pago":"A pagar"})),
             ...state.incomes.map(e=>({...e,_t:"Receita",_s:e.received?"Recebido":"A receber"}))];
  all.sort((a,b)=>a.date.localeCompare(b.date)).forEach(e=>{
    rows.push([e.date,e._t,e.description,e.category,e.paymentMethod,e._s,(e.amountCents/100).toFixed(2).replace(".",",")]);
  });
  download("controle-de-despesas.csv","\uFEFF"+rows.map(r=>r.map(csvCell).join(";")).join("\n"),"text/csv;charset=utf-8");
  showToast("CSV exportado 📄");
}
function exportJson(){
  download("controle-de-despesas-backup.json",JSON.stringify({app:"controle-despesas-premium",version:1,exportedAt:new Date().toISOString(),expenses:state.expenses,incomes:state.incomes,budgets:state.budgets},null,2),"application/json");
  showToast("Backup JSON exportado 💾");
}
async function importJson(file){
  try{
    const parsed=JSON.parse(await file.text());
    const expenses=Array.isArray(parsed) ? parsed : parsed.expenses;
    const incomes=Array.isArray(parsed.incomes) ? parsed.incomes : [];
    if(!Array.isArray(expenses) || !expenses.every(validExpense) || !incomes.every(validIncome)) throw new Error("formato inválido");
    if(!confirm(`Importar ${expenses.length+incomes.length} lançamento(s)? Isso substitui os dados atuais deste navegador.`)) return;
    state.expenses=expenses; state.incomes=incomes;
    state.budgets=parsed.budgets && typeof parsed.budgets==="object" ? parsed.budgets : {};
    saveState(); render(); showToast("Backup importado ✅");
  }catch{ alert("Não consegui importar: arquivo JSON inválido ou fora do formato do backup."); }
}
function loadSample(){
  if(state.expenses.length && !confirm("Carregar dados de exemplo? Eles serão adicionados aos lançamentos atuais.")) return;
  const today=new Date();
  const mk=(offset,description,amountCents,category,paymentMethod,paid)=>{
    const d=new Date(today); d.setDate(d.getDate()+offset);
    return {id:uid(),description,amountCents,category,paymentMethod,date:dateKey(d),paid};
  };
  state.expenses.push(
    mk(-2,"Mercado da semana",18490,"Alimentação","Pix",true),
    mk(-1,"Transporte",3200,"Transporte","Pix",true),
    mk(0,"Almoço",3890,"Alimentação","Cartão",true),
    mk(3,"Conta de internet",9990,"Contas","Boleto",false),
    mk(7,"Farmácia",6450,"Saúde","Cartão",false)
  );
  state.incomes.push(mk(0,"Salário (exemplo)",250000,"Salário","Pix",true),
                     mk(10,"Freelance (exemplo)",60000,"Freelance","Pix",false));
  if(!state.budgets["Alimentação"]) state.budgets["Alimentação"]=80000;
  if(!state.budgets["Contas"]) state.budgets["Contas"]=50000;
  currentMonth=monthKey(today);
  saveState(); render(); showToast("Dados de exemplo carregados ✨");
}

function init(){
  fillSelect(els.category,CATEGORIES);
  fillSelect(els.payment,PAYMENTS);
  fillSelect(els.budgetCategory,CATEGORIES);

  $("newExpenseBtn").addEventListener("click",()=>openDialog());
  $("newIncomeBtn").addEventListener("click",()=>openDialog(null,"income"));
  $("fabBtn").addEventListener("click",()=>openDialog());
  $("fabIncomeBtn").addEventListener("click",()=>openDialog(null,"income"));
  els.entryType.addEventListener("change",syncEntryType);
  document.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click",()=>{
    if(b.dataset.nav==="lancar"){ openDialog(); return; }
    viewMode=b.dataset.nav; render(); window.scrollTo({top:0,behavior:"smooth"});
  }));
  $("recNewBtn").addEventListener("click",()=>openDialog(null,"income"));
  document.querySelectorAll("[data-period]").forEach(btn=>btn.addEventListener("click",()=>{
    dashPeriod=Number(btn.dataset.period);
    document.querySelectorAll("[data-period]").forEach(b=>b.classList.toggle("active",b===btn));
    renderDashboard();
  }));
  $("emptyNewBtn").addEventListener("click",()=>openDialog());
  $("closeDialogBtn").addEventListener("click",closeDialog);
  $("cancelDialogBtn").addEventListener("click",closeDialog);
  $("prevMonthBtn").addEventListener("click",()=>{ currentMonth=addMonths(currentMonth,-1); render(); });
  $("nextMonthBtn").addEventListener("click",()=>{ currentMonth=addMonths(currentMonth,1); render(); });
  $("themeBtn").addEventListener("click",()=>{
    state.theme=state.theme==="dark" ? "light" : "dark";
    saveState(); render();
  });
  els.searchInput.addEventListener("input",renderList);
  els.clearFilterBtn.addEventListener("click",()=>{ activeCategory=""; render(); });

  document.querySelectorAll("[data-date-offset]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const d=new Date(); d.setDate(d.getDate()+Number(btn.dataset.dateOffset));
      els.date.value=dateKey(d);
      els.paid.checked=els.date.value<=dateKey(new Date());
    });
  });
  els.date.addEventListener("change",()=>{
    if(els.date.value>dateKey(new Date())) els.paid.checked=false;
  });

  els.form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const amountCents=parseMoneyToCents(els.amount.value);
    const description=els.description.value.trim();
    if(!amountCents){ alert("Informe um valor válido, por exemplo 42,90."); els.amount.focus(); return; }
    if(!description){ alert("Informe a descrição do gasto."); els.description.focus(); return; }
    if(!els.date.value){ alert("Informe a data."); els.date.focus(); return; }
    const isIncome=els.entryType.value==="income";
    const future=els.date.value>dateKey(new Date());
    const data={description,amountCents,category:els.category.value,paymentMethod:els.payment.value,date:els.date.value};
    if(isIncome) data.received=future ? false : els.paid.checked;
    else data.paid=future ? false : els.paid.checked;
    const list=isIncome ? state.incomes : state.expenses;
    if(els.expenseId.value){
      const e=list.find(x=>x.id===els.expenseId.value);
      if(e) Object.assign(e,data);
      showToast(isIncome ? "Receita atualizada 💰" : "Gasto atualizado ✅");
    }else{
      list.push({id:uid(),...data});
      showToast(isIncome ? (data.received ? "Receita lançada 💰" : "Lançada como a receber ⏳")
                         : (data.paid ? "Gasto lançado ✅" : "Lançado como a pagar ⏳"));
    }
    currentMonth=data.date.slice(0,7);
    saveState(); closeDialog(); render();
  });

  els.deleteBtn.addEventListener("click",()=>{
    const id=els.expenseId.value;
    if(!id || !confirm("Apagar este lançamento?")) return;
    if(els.entryType.value==="income") state.incomes=state.incomes.filter(e=>e.id!==id);
    else state.expenses=state.expenses.filter(e=>e.id!==id);
    saveState(); closeDialog(); render(); showToast("Lançamento apagado 🗑️");
  });

  $("budgetForm").addEventListener("submit",(event)=>{
    event.preventDefault();
    const cat=els.budgetCategory.value;
    const cents=parseMoneyToCents(els.budgetAmount.value);
    if(els.budgetAmount.value.trim() && !cents){ alert("Informe um limite válido, por exemplo 800,00."); return; }
    if(cents) state.budgets[cat]=cents; else delete state.budgets[cat];
    els.budgetAmount.value="";
    saveState(); render(); showToast(cents ? "Orçamento definido 🎯" : "Orçamento removido");
  });

  $("exportCsvBtn").addEventListener("click",exportCsv);
  $("exportJsonBtn").addEventListener("click",exportJson);
  $("importJsonInput").addEventListener("change",(event)=>{
    const file=event.target.files[0];
    if(file) importJson(file);
    event.target.value="";
  });
  $("sampleBtn").addEventListener("click",loadSample);
  $("sampleBtn2").addEventListener("click",loadSample);
  $("clearAllBtn").addEventListener("click",()=>{
    if(!confirm("Apagar TODOS os lançamentos e orçamentos deste navegador? Essa ação não tem desfazer.")) return;
    state.expenses=[]; state.incomes=[]; state.budgets={}; activeCategory=""; els.searchInput.value="";
    saveState(); render(); showToast("Tudo apagado. Começando do zero 🌱");
  });

  render();
}


/* ===== Dashboard ===== */
function monthLabel(month,opts){ const [y,m]=month.split("-").map(Number);
  return new Date(y,m-1,1).toLocaleDateString("pt-BR",opts||{month:"short"}).replace(".",""); }
function totalsFor(month){
  const ex=state.expenses.filter(e=>e.date.startsWith(month));
  const inc=state.incomes.filter(e=>e.date.startsWith(month));
  const paid=ex.filter(e=>e.paid).reduce((s,e)=>s+e.amountCents,0);
  const total=ex.reduce((s,e)=>s+e.amountCents,0);
  const income=inc.reduce((s,e)=>s+e.amountCents,0);
  const received=inc.filter(e=>e.received).reduce((s,e)=>s+e.amountCents,0);
  return {month,total,paid,pending:total-paid,income,received,receivable:income-received,balance:income-total,count:ex.length};
}
function renderDashboard(){
  const now=monthKey(new Date());
  const months=Array.from({length:dashPeriod},(_,i)=>addMonths(now,i-(dashPeriod-1)));
  const data=months.map(totalsFor);
  const max=Math.max(1,...data.map(d=>Math.max(d.total,d.income)));
  $("dashChart").innerHTML=data.map(d=>{
    const h=v=>Math.max(v?4:0,Math.round(v/max*170));
    return `<button type="button" class="dash-col ${d.month===currentMonth?"current":""}" data-month="${d.month}" title="${monthLabel(d.month,{month:"long",year:"numeric"})}: receitas ${money(d.income)} · despesas ${money(d.total)}">
      <span class="dash-bars">
        <span class="dash-bar" style="height:${h(d.income)}px"><span class="seg-income" style="height:100%"></span></span>
        <span class="dash-bar" style="height:${h(d.total)}px"><span class="seg-paid" style="height:${d.total?d.paid/d.total*100:0}%"></span><span class="seg-pending" style="height:${d.total?d.pending/d.total*100:0}%"></span></span>
      </span><small>${monthLabel(d.month)}</small></button>`;
  }).join("");
  $("dashChart").querySelectorAll("[data-month]").forEach(b=>b.addEventListener("click",()=>{
    currentMonth=b.dataset.month; viewMode="month"; activeCategory=""; render();
  }));
  const periodTotal=data.reduce((s,d)=>s+d.total,0);
  const periodIncome=data.reduce((s,d)=>s+d.income,0);
  const withSpend=data.filter(d=>d.total>0);
  const average=withSpend.length ? Math.round(periodTotal/withSpend.length) : 0;
  const biggest=data.reduce((a,d)=>d.total>(a?a.total:-1)?d:a,null);
  const cur=totalsFor(now), prev=totalsFor(addMonths(now,-1));
  const diff=cur.total-prev.total;
  const diffTxt=prev.total ? `${diff>=0?"▲":"▼"} ${money(Math.abs(diff))} (${Math.abs(Math.round(diff/prev.total*100))}%) vs mês anterior` : "sem mês anterior pra comparar";
  const stat=(label,value,sub,neg)=>`<div class="dash-stat ${neg?"negative":""}"><small>${label}</small><strong>${value}</strong>${sub?`<div class="sub">${sub}</div>`:""}</div>`;
  $("dashStats").innerHTML=
    stat("Receitas no período",money(periodIncome))+
    stat("Despesas no período",money(periodTotal))+
    stat("Saldo do período",money(periodIncome-periodTotal),"receitas − despesas",periodIncome-periodTotal<0)+
    stat("Média por mês com gasto",money(average))+
    stat("Maior mês",biggest&&biggest.total?money(biggest.total):"—",biggest&&biggest.total?monthLabel(biggest.month,{month:"long",year:"numeric"}):"")+
    stat("Este mês × anterior",money(cur.total),diffTxt);
  const inPeriod=e=>months.includes(e.date.slice(0,7));
  const catTotals=categoryTotals(state.expenses.filter(inPeriod));
  const catRows=CATEGORIES.filter(c=>catTotals[c]>0).sort((a,b)=>catTotals[b]-catTotals[a]);
  $("dashCategories").innerHTML=catRows.length ? catRows.map(c=>{
    const pct=periodTotal?Math.round(catTotals[c]/periodTotal*100):0;
    return `<div class="dash-row"><span><span class="cat-chip" data-cat="${escapeHtml(c)}">${CATEGORY_ICONS[c]}</span>${escapeHtml(c)}<span class="pct-badge">${pct}%</span></span><strong>${money(catTotals[c])}</strong></div>`;
  }).join("") : '<p class="hint">Sem despesas no período.</p>';
  const payTotals=Object.fromEntries(PAYMENTS.map(p=>[p,0]));
  state.expenses.filter(inPeriod).forEach(e=>{ payTotals[e.paymentMethod]+=e.amountCents; });
  const payRows=PAYMENTS.filter(p=>payTotals[p]>0).sort((a,b)=>payTotals[b]-payTotals[a]);
  $("dashPayments").innerHTML=payRows.length ? payRows.map(p=>{
    const pct=periodTotal?Math.round(payTotals[p]/periodTotal*100):0;
    return `<div class="dash-row"><span>${escapeHtml(p)}<span class="pct-badge">${pct}%</span></span><strong>${money(payTotals[p])}</strong></div>`;
  }).join("") : '<p class="hint">Sem despesas no período.</p>';
  $("dashUpcoming").innerHTML=[1,2,3].map(i=>{
    const t=totalsFor(addMonths(now,i));
    return `<div class="dash-row"><span style="text-transform:capitalize">${monthLabel(t.month,{month:"long",year:"numeric"})}<div class="sub">a pagar ${money(t.pending)} · a receber ${money(t.receivable)}</div></span><strong>${money(t.balance)}</strong></div>`;
  }).join("");
  const due=[...state.expenses.filter(e=>!e.paid).map(e=>({...e,kind:"expense"})),
             ...state.incomes.filter(e=>!e.received).map(e=>({...e,kind:"income"}))]
    .sort((a,b)=>a.date.localeCompare(b.date)).slice(0,6);
  $("dashDue").innerHTML=due.length ? due.map(e=>`
    <div class="dash-row"><span><span class="cat-chip" data-cat="${escapeHtml(e.category)}" data-kind="${e.kind}">${e.kind==="income"?INCOME_ICONS[e.category]:CATEGORY_ICONS[e.category]}</span>${escapeHtml(e.description)}<div class="sub">${parseDateKey(e.date).toLocaleDateString("pt-BR")} · ${e.kind==="income"?"a receber":"a pagar"}</div></span>
    <span><strong>${money(e.amountCents)}</strong> <button type="button" class="mini-btn pay" data-due="${escapeHtml(e.id)}" data-kind="${e.kind}">✓ ${e.kind==="income"?"Receber":"Pagar"}</button></span></div>`).join("")
    : '<p class="hint">Nada pendente. 🎉</p>';
  $("dashDue").querySelectorAll("[data-due]").forEach(b=>b.addEventListener("click",()=>markPaid(b.dataset.due,b.dataset.kind)));
}

document.addEventListener("DOMContentLoaded",init);
