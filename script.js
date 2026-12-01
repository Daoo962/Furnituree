document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.querySelector(".menu"),nav=document.querySelector("#nav");
 menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));menu.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav.classList.toggle("open",!open)});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const target=document.querySelector(a.getAttribute("href"));if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"})}}));
 const filters=document.querySelectorAll("[data-filter]"),products=document.querySelectorAll(".product");
 filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});products.forEach(p=>p.hidden=btn.dataset.filter!=="all"&&p.dataset.category!==btn.dataset.filter)}));
 document.querySelectorAll("[data-jump]").forEach(a=>a.addEventListener("click",()=>{const f=document.querySelector('[data-filter="'+a.dataset.jump+'"]');if(f)f.click()}));
 const slides=[...document.querySelectorAll(".testimonial")],dots=[...document.querySelectorAll(".dots button")];let current=0;
 function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle("current",n===current));dots.forEach((d,n)=>d.classList.toggle("selected",n===current))}
 document.querySelector("#prev").addEventListener("click",()=>show(current-1));document.querySelector("#next").addEventListener("click",()=>show(current+1));dots.forEach((d,i)=>d.addEventListener("click",()=>show(i)));
 document.querySelectorAll(".question").forEach(q=>q.addEventListener("click",()=>{const was=q.getAttribute("aria-expanded")==="true";document.querySelectorAll(".question").forEach(other=>{other.setAttribute("aria-expanded","false");other.nextElementSibling.hidden=true});if(!was){q.setAttribute("aria-expanded","true");q.nextElementSibling.hidden=false}}));
 const top=document.querySelector("#topButton");function toggleTop(){top.classList.toggle("visible",scrollY>450)}window.addEventListener("scroll",toggleTop,{passive:true});toggleTop();top.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
 document.querySelector("#contactForm").addEventListener("submit",e=>{e.preventDefault();document.querySelector("#formNote").textContent="Thank you! This demo enquiry is ready. Connect the form to an email service to receive messages.";e.currentTarget.reset()});
 document.querySelector("#year").textContent=new Date().getFullYear();
});