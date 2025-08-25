// gsap.from("#box",{
//     x:1000,
//     duration:2,
//     delay:1,
//     backgroundColor:'green',
//     rotate:'360deg',
//     borderRadius:'50%',
//     scale:0.2
// })

// =============================================

// gsap.from("h1",{
//     y:50,
//     duration:2,
//     opacity:0,
//     delay:1,
//     stagger:1
// })

// ==============================

// gsap.to("#circle",{
//     x:1200,
//     borderRadius:'10px',
//     duration:2.5,
//     delay:1,
//     rotate:360,
//     backgroundColor:'red',
//     repeat:-1,yoyo:true
// })


// ==========================
var tl=gsap.timeline()
tl.to("#box1",{
    x:1200,
    duration:2.5,
    rotate:360
})
tl.to("#box2",{
    x:1200,
    duration:2.5,    
    rotate:360,
    borderRadius:'50%'
})
tl.to("#box3",{
    x:1000,
    duration:2.5,
    rotate:-360,
    backgroundColor:'yellow'
})