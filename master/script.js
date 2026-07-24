let splitText, animation;

function setup() {
    if (splitText) splitText.revert();
    if (animation) animation.kill();

    splitText = new SplitType('h1', { types: 'chars, words, lines' });

    animation = gsap.from(splitText.chars, {
        delay: 2,

        x: 150,
        opacity: 0,
        duration: 0.7,
        ease: "power4",
        stagger: 0.04,

        force3D: true,
        repeat: -1,
        yoyo: true,
        repeatDelay: 2.5
    });
}

setup();

let resizeTimeout;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(setup, 150);
});