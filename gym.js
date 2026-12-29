$('.team-slider').owlCarousel({
    loop: true,
    margin: 25,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {

        0: {
            items: 1
        },

        768: {
            items: 2
        },

        992: {
            items: 3
        },

        1200: {
            items: 3
        }
    }
});