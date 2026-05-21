// jQuery
$('.title').click(function(){

    // A 영역 슬라이드 토글
    $(this).next('.text_info').stop().slideToggle();

    // 현재 li 찾기
    let parentLi = $(this).closest('li');

    // plus / minus 토글
    parentLi.find('.plus').toggle();
    parentLi.find('.minus').toggle();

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


$(".util>li:nth-child(4)>.submenu>li:nth-child(1)").on('click', function () {
  location.href = 'notice.html#refund_wrap';
});


$(".util>li:nth-child(4)>.submenu>li:nth-child(2)").on('click', function () {
  location.href = 'notice.html#faq_wrap';
});