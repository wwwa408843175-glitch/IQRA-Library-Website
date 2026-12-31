document.addEventListener("DOMContentLoaded",()=>{
 const params=new URLSearchParams(location.search),book=BOOKS.find(b=>b.id===params.get("id"))||BOOKS[0];
 const title=document.getElementById("readerTitle"),author=document.getElementById("readerAuthor"),cover=document.getElementById("readerCover"),content=document.getElementById("readingContent");
 title.textContent=bookTitle(book);author.textContent=bookAuthor(book);cover.textContent=book.symbol;cover.className=`reader-cover cover-${book.color}`;
 let page=0,font=19;
 function render(){const item=book.pages[page];content.innerHTML=`<h2>${item.title}</h2>${item.text.split("\n\n").map(p=>`<p>${p}</p>`).join("")}`;content.style.fontSize=font+"px";document.getElementById("pageNumber").textContent=`${page+1} / ${book.pages.length}`;document.getElementById("prevPage").disabled=page===0;document.getElementById("nextPage").disabled=page===book.pages.length-1;}
 document.getElementById("readerSave").addEventListener("click",()=>{if(!isSaved(book.id))toggleSaved(book.id);showToast(t("bookSaved"));});
 document.getElementById("prevPage").addEventListener("click",()=>{if(page>0){page--;render();}});
 document.getElementById("nextPage").addEventListener("click",()=>{if(page<book.pages.length-1){page++;render();}});
 document.getElementById("increaseFont").addEventListener("click",()=>{font=Math.min(27,font+1);render();});
 document.getElementById("decreaseFont").addEventListener("click",()=>{font=Math.max(15,font-1);render();});
 document.getElementById("themeToggle").addEventListener("click",()=>document.querySelector(".reading-area").classList.toggle("reading-dark"));
 if(!params.get("id"))showToast(t("bookNotFound"));render();
});