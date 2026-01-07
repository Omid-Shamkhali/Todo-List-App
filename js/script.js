let $=document
let btnDelete=$.querySelectorAll('.fa.fa-trash-o.delete');
let ulTag=$.querySelectorAll('.list-group.todos.mx-auto.text-light')[0]
let inputTag=$.querySelectorAll('.form-control.m-auto')[0]


    
btnDelete.forEach(function(btn){
    
    btn.addEventListener('click',function(){
        btn.parentNode.remove()
    })
})

inputTag.addEventListener('keydown',function(event){
  
        if(event.key==='Enter'){
            event.preventDefault()
           let newLiTag=$.createElement('li')
           newLiTag.className="list-group-item d-flex justify-content-between align-items-center"
         let newSpanTag=$.createElement('span')
         newSpanTag.innerHTML=inputTag.value
         newLiTag.appendChild(newSpanTag)
         let newiTagDelete=$.createElement('i')
         newiTagDelete.className="fa fa-trash-o delete"
         newiTagDelete.addEventListener('click', function(){
             newLiTag.remove();
             });
         newLiTag.appendChild(newiTagDelete)
         ulTag.appendChild(newLiTag)
        }
})
