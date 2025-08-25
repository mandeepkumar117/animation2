// Initialize Lenis
const lenis = new Lenis();

lenis.on('scroll', (e) => {
  console.log("scroll ho raha hai");
});

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);