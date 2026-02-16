const videos = document.querySelectorAll('.on-hover-video');

videos.forEach(video => {
    video.addEventListener("mouseover", function () {
        this.play()
    })
    video.addEventListener("mouseleave", function() {
        this.pause()
    })
})