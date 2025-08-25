gsap.from("#page1 #box",{
    scale:0,
    rotate:360,
    duration:1,
    delay:2
})
gsap.from("#page2 #box",{
    scale:0,
    rotate:360,
    duration:1,
    delay:2,
    scrollTrigger:{
        trigger:'#page2 #box',
        scroller:'body',
        markers:true,
        start:'top 50%',
        end:'top 30%',
        scrub:5
    }
})
gsap.to("#page3 #box",{
    x:500,    
    duration:1,
    delay:2,
    scrollTrigger:{
        trigger:'#page3 #box',
        scroller:'body',
        markers:true,
        start:'top 60%',
        end:'top 30%',
        scrub:true ,
        pin:true
    }
})