document.querySelectorAll(".tree li").forEach(function(e){if(e.children.length>0){var t=e.childNodes[0],n=document.createElement("span");n.appendChild(t),e.insertBefore(n,e.firstChild),n.addEventListener("click",function(e){var t=e.target;if("SPAN"===t.tagName){var n=t.parentElement.querySelector(":scope > ul");n&&(n.hidden=!n.hidden)}})}});
//# sourceMappingURL=index.e5dc9e2b.js.map
