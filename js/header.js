

(function($){

    $(".menu_toggle").click(function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(".menu_part").slideToggle();
        });


        $(".menu_arrow").click(function () {
            $(this).next().toggleClass("firstblock");
            $(this).parent().toggleClass("active_new");
            $(this).parent().siblings().removeClass("active_new");
        });



        $(window).scroll(function () {
        var scroll = $(window).scrollTop();
        if (scroll >= 200) {
        $("header").addClass("header_fixed");
        } else {
        $("header").removeClass("header_fixed");
        }
        });


})(jQuery);