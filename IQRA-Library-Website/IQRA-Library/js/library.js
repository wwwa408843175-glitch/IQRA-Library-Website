document.addEventListener("DOMContentLoaded",()=>{
 const grid=document.getElementById("savedBooks");if(!grid)return;
 function render(){
  const saved=getSaved();const list=BOOKS.filter(b=>saved.includes(b.id));
  grid.innerHTML=list.map(bookCard).join("");document.getElementById("savedCount").textContent=`${list.length} ${t("booksCount")}`;
  document.getElementById("emptyLibrary").classList.toggle("hidden",list.length>0);
  bindSaveButtons();grid.querySelectorAll("[data-save]").forEach(btn=>btn.addEventListener("click",()=>setTimeout(render,30)));
 }
 render();
});