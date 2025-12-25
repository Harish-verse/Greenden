// selecting side navbar,Menuicon

var sidenav = document.getElementById('sidenav')
var menuicon = document.getElementById('menuicon')
var closenav = document.getElementById('closenav')

menuicon.addEventListener("click",function(){
    sidenav.style.right=0
})

closenav.addEventListener("click",function()
{
    sidenav.style.right="-50%"
})

// Product search functionality

var ProductContainer = document.getElementById("product-container")

var Search = document.getElementById("search")

var productlist = ProductContainer.querySelectorAll("div")
       
        search.addEventListener("keyup",function(){
        var entervalue = event.target.value.toUpperCase()
        
        for(count=0; count<productlist.length; count=count+1)
    {
        if(productlist[count].textContent.toUpperCase().indexOf(entervalue)<0)
        {
            productlist[count].style.display="none"
        }
        else{
            productlist[count].style.display="block"
        }
    }
    })