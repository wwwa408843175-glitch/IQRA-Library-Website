document.addEventListener("DOMContentLoaded",()=>{
 const grid=document.getElementById("allBooks"),search=document.getElementById("bookSearch"),category=document.getElementById("categoryFilter"),sort=document.getElementById("sortBooks");
 if(!grid)return;
 const params=new URLSearchParams(location.search);if(params.get("category"))category.value=params.get("category");
 function render(){
  let list=[...BOOKS];const q=(search.value||"").trim().toLowerCase();
  if(q)list=list.filter(b=>[b.title,b.titleEn,b.author,b.authorEn,b.description,b.descriptionEn].join(" ").toLowerCase().includes(q));
  if(category.value!=="all")list=list.filter(b=>b.category===category.value);
  if(sort.value==="title")list.sort((a,b)=>bookTitle(a).localeCompare(bookTitle(b)));
  grid.innerHTML=list.map(bookCard).join("");
  document.getElementById("resultsCount").textContent=`${list.length} ${t("booksCount")}`;
  document.getElementById("emptyBooks").classList.toggle("hidden",list.length!==0);
  bindSaveButtons();
 }
 [search,category,sort].forEach(el=>el.addEventListener(el===search?"input":"change",render));render();
});