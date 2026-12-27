document.fonts.ready.then(() => {
    const split = SplitText.create(".text", {
        type: "lines, words, chars",
        mask: "words"
    });
    gsap.from(split.words, {
        yPercent: 100,
        duration: 0.5,
        ease: "power4.out",
        stagger: 0.3,
    });
});

const tl = gsap.timeline();     // gsap timeline

tl.from(".logo", {
    x: -100,
    rotate: -360,
    opacity: 0,
    duration: 0.8,
})
.from(".anchor-button", {
    x: 100,
    opacity: 0,
    ease: "power2.out",
    duration: 0.5,
    stagger: 0.1,
}, "-=0.5")
.from(".bull", {
    opacity: 0,
    ease: "power1.out",
    duration: 1,
}, "-=0.5")
.from(".anchor-logo", {
    y: 100,
    duration: 0.5,
}, "-=0.7")
.fromTo(".logo", 
    {rotate: -5,},      // from part
    {rotate: 5, duration: 1, ease: "elastic.out", repeat: -1, repeatDelay: 0.5, yoyo: true, // to part
})
.fromTo(".anchor-logo", 
    {scale: 1,},      // from part
    {scale: 1.2, duration: 1, ease: "elastic.out", repeat: -1, repeatDelay: 0.5, yoyo: true, stagger: 0.2 // to part
});