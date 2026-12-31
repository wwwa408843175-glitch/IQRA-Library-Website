document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("contactForm");if(!form)return;
 form.addEventListener("submit",event=>{event.preventDefault();const name=document.getElementById("contactName"),email=document.getElementById("contactEmail"),message=document.getElementById("contactMessage");
 if(!name.value.trim()||!email.validity.valid||!message.value.trim()){form.reportValidity();return;}
 document.getElementById("formFeedback").textContent=t("contactSuccess");form.reset();
 });
});