// for 1 element
// var h1text=document.querySelector("#firsth1").textContent

// var splittedtext=h1text.split("")
// var clutter=""

// splittedtext.forEach(function(elem){
//     clutter += `<span>${elem}</span>`
// })

// document.querySelector("#firsth1").innerHTML= clutter

// gsap.to("#page2 h1 span",{
//     color:"#e3e3c4",
//     stagger:0.1,
//     scrollTrigger:{
//         trigger:"page2 h1",
//         scroller:"body",
//         markers:true,
//         start:"bottom 50%",
//         end:"bottom 10%",
//         scrub:5
//     }
// })

var allh1= document.querySelectorAll("page2 h1")

allh1.forEach(function(elem){
    var clutter = ""
    var h1text=elem.textContent
    var splittedtext=h1text.split("")
    splittedtext.forEach(function(e){
        clutter += `<span>${e}</span>`
    })
    elem.innerHTML = clutter
    console.log(e)
})

gsap.to("#page2 h1 ",{
    color:"#e3e3c4",
    stagger:0.3,
    scrollTrigger:{
        trigger:"page2 h1",
        scroller:"body",
        markers:true,
        start:"bottom 50%",
        end:"bottom 10%",
        scrub:5
    }
})