
(function($){

    $(".play_bnt").on("click", function () {
        let vidSrc = $(this).siblings("iframe");
        let cover = $(this).siblings(".thumb");
        vidSrc.trigger("play");
        cover.hide();
        $(this).hide();
    });




$('.campuses_sliding').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    speed: 1500,
    autoplay: false,
    autoplaySpeed: 2000,
    infinite: true,
    fade:true,
    loop: true,
    dots: false,
    arrows: true,
    nextArrow: '.next-link-campuses',
    prevArrow: '.previous-link-campuses',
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



//   $('.edge_slider').slick({
//     slidesToShow: 1,
//     slidesToScroll: 1,
//      speed: 1500,
//     autoplay: false,
//     autoplaySpeed: 2000,
//     infinite: true,
//     loop: true,
//     dots: false,
//     arrows: true,
//     nextArrow: '.next-link-edge',
//     prevArrow: '.previous-link-edge',
//     responsive: [
//         {
//             breakpoint: 1200,
//             settings: {
//             slidesToShow: 1,
//             slidesToScroll: 1,
//             infinite: true,
//             }
//         },
//         {
//             breakpoint: 767,
//             settings: {
//             slidesToShow: 1,
//             slidesToScroll: 1,
//             arrows: true,
//             }
//         },
//       ]
//   });


 
$('.edge_slider').slick({
    dots: false,
    infinite: true,
    arrows: true,
    speed: 1500,
    slidesToShow: 1,
    slidesToScroll: 1,
         nextArrow: '.next-link-edge',
      prevArrow: '.previous-link-edge',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          
          dots: false,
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
          slidesToScroll: 1
        }
      }
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ]
  });



  $('.awards_slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
     speed: 1500,
    autoplay: false,
    autoplaySpeed: 2000,
    infinite: true,
    loop: true,
    dots: false,
    arrows: true,
    nextArrow: '.next-link-edge',
    prevArrow: '.previous-link-edge',
     settings: "unslick",
    responsive: [
        {
            breakpoint: 9999,
            settings: "unslick"
          },
        {
            breakpoint: 1200,
            settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            }
        },

        {
            breakpoint: 769,
            settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: true,
            }
        },

        {
            breakpoint: 767,
            settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            settings: "unslick",
            }
        },
      ]
  });





  $('.press-slider-nav').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    arrows: true,
    nextArrow: '.next-link-press',
    prevArrow: '.previous-link-press',
    nextArrow: '.link-press-next',
    prevArrow: '.link-press-previous',
    responsive: [
        {
            breakpoint: 1200,
            settings: {
            slidesToShow: 2,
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

  $('.Blog-slider-nav').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    arrows: true,
    nextArrow: '.next-link-Blog',
    prevArrow: '.previous-link-Blog',
    responsive: [
        {
            breakpoint: 1200,
            settings: {
            slidesToShow: 2,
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


  $('.event-slider-nav').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    arrows: true,
    nextArrow: '.next-link-event',
    prevArrow: '.previous-link-event',
    responsive: [
        {
            breakpoint: 1200,
            settings: {
            slidesToShow: 2,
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



  $('.case-study-slider-nav').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    arrows: true,
    nextArrow: '.next-link-case-study',
    prevArrow: '.previous-link-case-study',
    responsive: [
        {
            breakpoint: 1200,
            settings: {
            slidesToShow: 2,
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


  $(".topicpart li").click(function () {
    $(".topicpart li").removeClass("activelink");
    $(this).addClass("activelink");
    var tagid = $(this).data("tag");
    $(".address_content").removeClass("active_part").addClass("hide");
    $("#" + tagid)
      .addClass("active_part")
      .removeClass("hide");
  });

  $(".tabbing_click a").click(function () {
    $(".tabbing_click a").removeClass("activelink");
    $(this).addClass("activelink");
    var tagid = $(this).data("tag");
    $(".esg_tabbing_part").removeClass("active_part").addClass("hide");
    $("#" + tagid)
        .addClass("active_part")
        .removeClass("hide");
});


  $('.gallery-for').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: false,
   asNavFor: '.gallery-nav',
   nextArrow: '.next-arrow-gallery',
    prevArrow: '.previous-arrow-gallery',
    asNavFor: '.gallery-nav'
  });
  $('.gallery-nav').slick({
    slidesToShow: 2,
    slidesToScroll: 1,
    asNavFor: '.gallery-for',
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    nextArrow: '.next-arrow-gallery',
    prevArrow: '.previous-arrow-gallery',
  });


  $('.blog-a').click(function(){
    $(".tab-blog").removeClass('tab-active');
    $(".tab-blog[data-id='"+$(this).attr('data-id')+"']").addClass("tab-active");
    $(".blog-a").removeClass('active-a');
    $(this).parent().find(".blog-a").addClass('active-a');
});





$('.genome_slider').slick({
    speed: 5000,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    // slidesToShow: 5,
    // slidesToScroll: 1,
    infinite: true,

    // autoplay: true,
    // autoplaySpeed: 3000,
    // speed: 3000,
    arrows: false,
    // swipe: false,
    // infinite:true,
    // loop:true,
    slidesToShow: 3.5,
    // cssEase: 'linear',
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
        breakpoint: 480,
        settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        }
    },
    ]
  });



 $('.industries_slider').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
   speed: 500,
  autoplay: false,
  autoplaySpeed: 1000,
  infinite: false,
  loop: true,
  dots: false,
  arrows: true,
  nextArrow: '.next-link-industries',
  prevArrow: '.previous-link-industries',
  responsive: [
      {
          breakpoint: 1200,
          settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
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
          slidesToShow: 1,
          slidesToScroll: 1,
          }
      },
    ]
});


$('.lifesciences_accordion').addClass('active');
$('.lifesciences_accordion').slideDown();
$('.lifesciences_head').on('click', function() {
    if($(this).hasClass('active')) {
      $(this).siblings('.lifesciences-content').slideUp();
      $(this).removeClass('active');
    }
    else {
      $('.lifesciences-content').slideUp();
      $('.lifesciences_head').removeClass('active');
      $(this).siblings('.lifesciences-content').slideToggle();
      $(this).toggleClass('active');
    }
});



})(jQuery);