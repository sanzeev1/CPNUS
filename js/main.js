//index slider
        var swiper = new Swiper(".mySwiper", {
            slidesPerView: "auto",
            loop: true,
            autoplay:true,
          pagination: {
            el: ".swiper-pagination",
            type: "progressbar",
         
          },
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
        });
     
//प्रेस विज्ञप्ति 
var swiper = new Swiper(".mySwiper1", {
    slidesPerView: 3,
    autoplay: true,
    loop:true,
    spaceBetween: 30,
    breakpoints: {
        450:{
            slidesPerView: 1,
          spaceBetween: 20,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
}
  });

  //फोटो ग्यालरी
var swiper = new Swiper(".mySwiper2", {
    slidesPerView: 3,
    autoplay: true,
    loop:true,
    spaceBetween: 30,
    breakpoints: {
        450:{
            slidesPerView: 1,
          spaceBetween: 20,
        },
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
}
  });


  var Dropdowns = function() {
    var t = $(".dropup, .dropright, .dropdown, .dropleft")
      , e = $(".dropdown-menu")
      , r = $(".dropdown-menu .dropdown-menu");
    $(".dropdown-menu .dropdown-toggle").on("click", function() {
        var a;
        return (a = $(this)).closest(t).siblings(t).find(e).removeClass("show"),
        a.next(r).toggleClass("show"),
        !1
    }),
    t.on("hide.bs.dropdown", function() {
        var a, t;
        a = $(this),
        (t = a.find(r)).length && t.removeClass("show")
    })
}()


   