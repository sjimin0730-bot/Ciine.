// cover1111111111111111
$(function () {

    $(".cover1").hide();

    $("ul li:nth-child(1)").mouseenter(function () {

        let cover = $(this).find(".cover1");

        cover
            .stop(true, true)
            .css({
                display: 'flex',
                opacity: 0,
                visibility: 'visible',
                filter: 'brightness(2)'
            })
            .animate({
                opacity: 1
            }, {
                duration: 600,
                step: function (now) {

                    let bright = 1 + (1 - now);

                    $(this).css(
                        'filter',
                        'brightness(' + bright + ')'
                    );

                }
            });

    });



    $("ul li:nth-child(1)").mouseleave(function () {
        $(".cover1").fadeOut(300);
    });

});



// cover2222222222222222222

$(function () {

    $(".cover2").hide();

    $("ul li:nth-child(2)").mouseenter(function () {

        let cover = $(this).find(".cover2");

        cover
            .stop(true, true)
            .css({
                display: 'flex',
                opacity: 0,
                visibility: 'visible',
                filter: 'brightness(2)'
            })
            .animate({
                opacity: 1
            }, {
                duration: 600,
                step: function (now) {

                    let bright = 1 + (1 - now);

                    $(this).css(
                        'filter',
                        'brightness(' + bright + ')'
                    );

                }
            });

    });



    $("ul li:nth-child(2)").mouseleave(function () {
        $(".cover2").fadeOut(300);
    });

});