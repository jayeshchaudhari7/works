
function loading() {

    let tl = gsap.timeline()

    tl.to(".yellow1", {
        top: "-100%",
        delay: 0.5,
        duration: 0.5,
        ease: 'expo.out'
    })

    tl.from(".yellow2", {
        top: "100%",
        duration: 0.9,
        ease: 'expo.out'
    }, "anim")

    tl.to(".loader h1", {
        color: "black",
        duration: 0.5,
        delay: 0.2
    }, "anim")

    tl.to(".loader", {
        opacity: 0
    })
    tl.to(".loader", {
        display: "none"
    })
}
loading()

const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});


let elems = document.querySelectorAll(".elem");
let page2 = document.querySelector(".page2");

elems.forEach(function (e) {
    e.addEventListener("mouseenter", function () {
        let bgimg = e.getAttribute("data-img")
        page2.style.backgroundImage = `url(${bgimg})`
    })
})
elems.forEach(function (e) {
    e.addEventListener("mouseleave", function () {
        page2.style.backgroundImage = ''
    })
})


document.querySelector(".footer h3").addEventListener("click", function () {
    scroll.scrollTo(0)
})

const images = document.querySelectorAll(".line .img-div");

images.forEach(img => {
    const randomHeight = Math.floor(Math.random() * 200) + 400; 
    img.style.height = randomHeight + "px";
});


setTimeout(() => {
    scroll.update();
}, 500);
