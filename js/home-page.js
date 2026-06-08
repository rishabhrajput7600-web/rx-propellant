
(function($){



    // start manu js

   $('.banner_slider_home').slick({
        dots: false,
        arrows: false,
        infinite: true,
        speed: 3000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 700,


        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              infinite: true,
              dots: false
            }
          },
          {
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            }
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            }
          }

        ]
      });




var fuel_slider = $('.fueling_slider');
fuel_slider.slick({
        slidesToScroll: 1,
        slidesToShow: 1.6,
        arrows: false,
        dots: true,
        vertical: true,
        verticalSwiping: true,
        speed: 1500,
        dots: false,
        arrows: false,
        cssEase: 'linear',
        autoplay: false,
        draggable: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                slidesToShow: 1.5,
                slidesToScroll: 1,
                infinite: true,
                }
            },
            {
                breakpoint: 767,
                settings: {
                slidesToShow: 1.3,
                slidesToScroll: 1,
                }
            },
          ]
        });



        fuel_slider.mousewheel(function(e) {
          e.preventDefault();
              if (e.deltaY < 0) {
                  $(this).slick('slickNext');
              }
              else {
                  $(this).slick('slickPrev');
              }
          });

      $('.slider').slick({
        autoplay: true,
        autoplaySpeed: 0,
        speed: 5000,
        arrows: false,
        swipe: false,
        slidesToShow: 4,
        cssEase: 'linear',
        pauseOnFocus: false,
        pauseOnHover: false,
      });




      $('.portfolio_slider').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                 speed: 1500,
                autoplay: true,
                autoplaySpeed: 2000,
                infinite: true,
                loop: true,
                fade: true,
                cssEase: 'linear',
                dots: false,
                arrows: false,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        infinite: true,
                        }
                    },
                    {
                        breakpoint: 767,
                        settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        }
                    },
                  ]
      });




      $('.driving_slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
         speed: 1500,
        autoplay: true,
        autoplaySpeed: 2000,
        infinite: true,
        loop: true,
        fade: true,
        cssEase: 'linear',
        dots: false,
        arrows: false,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                }
            },
            {
                breakpoint: 767,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                }
            },
          ]
});

      $('.scientific_slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        speed: 1000,
        autoplaySpeed: 1000,
        infinite: true,
        loop: true,
        // cssEase: 'linear',
        dots: false,
        loop:true,
        arrows: true,
        nextArrow: '.next-link-custom',
        prevArrow: '.previous-link-custom',
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                }
            },
            {
                breakpoint: 767,
                settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                }
            },
          ]


});













$('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  loop:true,
  fade: true,
  asNavFor: '.slider-nav'
});


$('.slider-nav').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  loop:true,
  arrows: true,
  nextArrow: '.next-link-custom',
  prevArrow: '.previous-link-custom',
  dots: false,
  // centerMode: true,
  focusOnSelect: true
});











$('.innovative_slider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
   speed: 1500,
  autoplay: false,
  autoplaySpeed: 2000,
  infinite: true,
  loop: true,
  dots: false,
  arrows: true,
  nextArrow: '.next-link-innovative',
  prevArrow: '.previous-link-innovative',
  responsive: [
      {
          breakpoint: 1200,
          settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          }
      },
      {
          breakpoint: 767,
          settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          }
      },
    ]
});








                $('.slider_logo').slick({
                  autoplay: true,
                  autoplaySpeed: 0,
                  speed: 5000,
                  arrows: false,
                  swipe: false,
                  slidesToShow: 5,
                  cssEase: 'linear',
                  loop:true,
                  pauseOnFocus: false,
                  pauseOnHover: false,
                  responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                        slidesToShow: 4,
                        slidesToScroll: 1,

                        }
                    },
                    {
                      breakpoint: 991,
                      settings: {
                      slidesToShow: 3,
                      slidesToScroll: 1,
                      }
                  },
                    {
                        breakpoint: 767,
                        settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1,
                        }
                    },
                    {
                      breakpoint: 414,
                      settings: {
                      slidesToShow: 2,
                      slidesToScroll: 1,
                      }
                  },
                  ]
                });








    })(jQuery);

