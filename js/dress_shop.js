// 창 이동 제이쿼리


$(".util>li:nth-child(2)").on('click', function () {
  location.href = 'studio_main.html#portfolio';
});


$(".util>li:nth-child(3)>.submenu>li:nth-child(1)").on('click', function () {
  location.href = 'sub_page/about.html#package_wrap';
});


$(".util>li:nth-child(3)>.submenu>li:nth-child(2)").on('click', function () {
  location.href = 'sub_page/about.html#process_wrap';
});


$(".util>li:nth-child(3)>.submenu>li:nth-child(3)").on('click', function () {
  location.href = 'sub_page/about.html#helper_wrap';
});


$(".util>li:nth-child(4)>.submenu>li:nth-child(1)").on('click', function () {
  location.href = 'sub_page/notice.html#refund_wrap';
});


$(".util>li:nth-child(4)>.submenu>li:nth-child(2)").on('click', function () {
  location.href = 'sub_page/notice.html#faq_wrap';
});


$(".f_gnb>li:nth-child(4)").on('click', function () {
  location.href = 'studio_main.html#portfolio';
});


$(".f_gnb>li:nth-child(6)").on('click', function () {
  location.href = 'sub_page/notice.html#faq_wrap';
});


// more

$(function(){
$(".more_box").hide();

$(".more").click(function(){
$(".more_box").show();
});

});