$(function () {
    
    $("#faq_wrap> ul> li").click(function () {
        $(this).children(".text_info").slideToggle();
    });

    $("#faq_wrap> ul> li").click(function () {
        $(this).toggleClass("turn");

        if ($(this).hasClass("turn") === true) {
            $(this).siblings().removeClass("turn");

        }

    });
});


// 창 이동 제이쿼리



$(".util>li:nth-child(2)").on('click', function () {
  location.href = '../studio_main.html#portfolio';
});


$(".util>li:nth-child(3)>.submenu>li:nth-child(1)").on('click', function () {
  location.href = 'about.html#package_wrap';
});


$(".util>li:nth-child(3)>.submenu>li:nth-child(2)").on('click', function () {
  location.href = 'about.html#process_wrap';
});


$(".util>li:nth-child(3)>.submenu>li:nth-child(3)").on('click', function () {
  location.href = 'about.html#helper_wrap';
});


$(".f_gnb>li:nth-child(4)").on('click', function () {
  location.href = '../studio_main.html#portfolio';
});