// portfolio cover

$(function(){
$(".cover1").hide();

$(".p_box1 ul li:nth-child(1)").mouseenter(function(){
$(".cover1").fadeIn(500);
});

$(".p_box1 ul li:nth-child(1)").mouseleave(function(){
$(".cover1").fadeOut(500);
});
});


$(function(){
$(".cover2").hide();

$(".p_box1 ul li:nth-child(2)").mouseenter(function(){
$(".cover2").fadeIn(500);
});

$(".p_box1 ul li:nth-child(2)").mouseleave(function(){
$(".cover2").fadeOut(500);
});
});


$(function(){
$(".cover3").hide();

$(".p_box2 ul li:nth-child(1)").mouseenter(function(){
$(".cover3").fadeIn(500);
});

$(".p_box2 ul li:nth-child(1)").mouseleave(function(){
$(".cover3").fadeOut(500);
});
});


$(function(){
$(".cover4").hide();

$(".p_box2 ul li:nth-child(2)").mouseenter(function(){
$(".cover4").fadeIn(500);
});

$(".p_box2 ul li:nth-child(2)").mouseleave(function(){
$(".cover4").fadeOut(500);
});
});


$(function(){
$(".cover5").hide();

$(".p_box3 ul li:nth-child(1)").mouseenter(function(){
$(".cover5").fadeIn(500);
});

$(".p_box3 ul li:nth-child(1)").mouseleave(function(){
$(".cover5").fadeOut(500);
});
});


$(function(){
$(".cover6").hide();

$(".p_box4 ul li:nth-child(1)").mouseenter(function(){
$(".cover6").fadeIn(500);
});

$(".p_box4 ul li:nth-child(1)").mouseleave(function(){
$(".cover6").fadeOut(500);
});
});

// ===============portfolio popup=====================
$(function(){

$(".popup1").hide();

$(".button1").click(function(){
$(".popup1").show();
});

$(".close1").click(function(){
$(".popup1").hide();
});

});



$(function(){

$(".popup2").hide();

$(".button2").click(function(){
$(".popup2").show();
});

$(".close2").click(function(){
$(".popup2").hide();
});

});



$(function(){

$(".popup3").hide();

$(".button4").click(function(){
$(".popup3").show();
});

$(".close3").click(function(){
$(".popup3").hide();
});

});



$(function(){

$(".popup4").hide();

$(".button3").click(function(){
$(".popup4").show();
});

$(".close4").click(function(){
$(".popup4").hide();
});

});



$(function(){

$(".popup5").hide();

$(".button5").click(function(){
$(".popup5").show();
});

$(".close5").click(function(){
$(".popup5").hide();
});

});



$(function(){

$(".popup6").hide();

$(".button6").click(function(){
$(".popup6").show();
});

$(".close6").click(function(){
$(".popup6").hide();
});

});



// 창 이동 제이쿼리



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


$(".f_gnb>li:nth-child(6)").on('click', function () {
  location.href = 'sub_page/notice.html#faq_wrap';
});
