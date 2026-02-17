const videos = document.querySelectorAll('.on-hover-video');

videos.forEach(video => {
    video.addEventListener("mouseover", function () {
        this.play()
    })
    video.addEventListener("mouseleave", function() {
        this.pause()
    })
})

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.create({
	trigger: '.image',
	start: 'top top',
	end: 'bottom+=70 center',
    pin: '.image-text',
});

ScrollTrigger.create({
	trigger: '.video',
	start: 'top top',
	end: 'bottom+=10 center',
    pin: '.video-text',
});