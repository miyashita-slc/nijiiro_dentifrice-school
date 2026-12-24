//telリンク無効
$(function(){
	var ua = navigator.userAgent.toLowerCase();
	var isMobile = /iphone/.test(ua)||/android(.+)?mobile/.test(ua);
	if (!isMobile) {
		$('a[href^="tel:"]').on('click', function(e) {
		e.preventDefault();
	});
	}
})
// footerMAPのスクロール対応
$(function(){
	$('#map').click(function () {
		$('#map iframe').css("pointer-events", "auto");
	});
});
//smooth scroll
$(function() {
	var offsetY = -10;
	var time = 500;
	$('a[href^=#]').click(function() {
		var target = $(this.hash);
		if (!target.length) return ;
		var targetY = target.offset().top+offsetY;
		$('html,body').animate({scrollTop: targetY}, time, 'swing');
		return false;
	});
});

//instagram
$(function() {
	var $sbiLoad = $('.slide_index_instagram01 #sbi_load');
	if($sbiLoad.length){
		var instaLoad = setInterval(function(){
			var sbi_load = $('#sbi_load').attr('class') ? $('#sbi_load').attr('class') : '';
			if(!sbi_load.match(/sbi_hidden/)){
				clearInterval(instaLoad);
				$('.slide_index_instagram01 #sbi_images').bxSlider({
					ticker:true,
					autoDirection:'prev',
					speed:100000,
				});
			}
		},500);
	}
	var $sbiLoad2 = $('.slide_index_instagram02 #sbi_load');
	if($sbiLoad.length){
		var instaLoad2 = setInterval(function(){
			var sbi_load2 = $('#sbi_load').attr('class') ? $('#sbi_load').attr('class') : '';
			if(!sbi_load2.match(/sbi_hidden/)){
				clearInterval(instaLoad);
				$('.slide_index_instagram02 #sbi_images').bxSlider({
					ticker:true,
					speed:100000,
				});
			}
		},500);
	}
});

//slide_case01
//$(function(){
	//$('.slide_case01').slick({
		//dots: true,
		//arrows: true,
		//autoplay: false,
		//adaptiveHeight: true,
		//fade: true,
		//slidesToShow: 1,
		//slidesToScroll: 1,
		//autoplaySpeed: 5000,
		//pauseOnFocus: false,
		//pauseOnHover: false,
		//draggable: false,
		//speed: 1200
	//});
//});

// //pagetop
// $(function() {
// 	$(".pagetop").hide();
// 	$(window).scroll(function () {
// 		var s = $(this).scrollTop();
// 		var m = 100;
// 		if(s > m) {
// 			$(".pagetop").fadeIn('slow');
// 		} else if(s < m) {
// 			$(".pagetop").fadeOut('slow');
// 		}
// 	});
// });
//fixmenu(sp)
$(function() {
	$(".fix").hide();
	$(window).scroll(function () {
		var s = $(this).scrollTop();
		var m = 100;
		var h = window.innerHeight ? window.innerHeight: $(window).height();
		var f = $("footer").offset().top;
		var p = f - h;
		if(s > m) {
			if(s < p){
				$(".fix").fadeIn('slow');
			}else{
				$(".fix").fadeOut('slow');
			}
		} else if(s < m) {
			$(".fix").fadeOut('slow');
		}
	});
});
//spmenu
// $(document).ready(function() {
// 	$('.drawer').drawer();
// });
// imgLiquid

//ロード、リサイズ時
$(window).on('load resize', function(){
	if(window.matchMedia('(min-width:785px)').matches){	//PC用処理
		$('.header-nav .nav-container').removeClass('sp-nav').addClass('pc-nav');
		$('#js-accordion_sp_in').css('display','flex');
		$('#js-accordion_sp').removeClass('open');
		$('#js-accordion_sp_in .child').hide();
		$('#js-accordion_sp_in .parent').removeClass('open');
	}else if(window.matchMedia('(max-width:784px)').matches){	//SP用処理
		$('.header-nav .nav-container').removeClass('pc-nav').addClass('sp-nav');
		if ( $('#js-accordion_sp').hasClass('open') ){
		   $('#js-accordion_sp_in').css('display', 'block');
	   }else{
		   $('#js-accordion_sp_in').css('display', 'none').removeClass('open');
	   }
   }//matchMedia
});//load resize
$(function(){
	$(".img_thmb").imgLiquid();
});
//ドロップダウンメニュー
$('.parent').hover(function(){
	if($(this).parents().hasClass('pc-nav')){
		$("ul:not(:animated)", this).slideDown();
	}
}, function(){
	if($(this).parents().hasClass('pc-nav')){
		$("ul.child",this).slideUp();
	}
});


$(document).ready(function() {

	//メインイメージのBGスライド
	var swiper = new Swiper('.main_img', {
		spaceBetween: 30,
		effect: 'fade',
		autoplay: 6000,
		speed: 1000,
		centeredSlides: true,
		loop: true,
	});

	//新着情報　スクロールバー
	$('#js-news-list').perfectScrollbar();

 });
  //sp menu
  $("#js-accordion_sp").click(function() {
	  $("#js-accordion_sp_in").slideToggle()
	  $('#js-accordion_sp').toggleClass('open');
  });
$(document).on('click', '.sp-nav .parent', function () {
	$('.child',this).slideToggle();
  	$('.parent').toggleClass('open');
});


  //トップに戻る
  var topBtn = $('#js-totop');
  var showFlag = false;
  //スクロールが700に達したらボタン表示
  	$(window).scroll(function () {
  	if ($(this).scrollTop() > 700 ) {
		if(window.matchMedia('(min-width:768px)').matches){
	  		if (showFlag == false) {
	  			showFlag = true;
	  			topBtn.stop().animate({'bottom' : '30px'}, 200);
	  		}
	  	}
	} else {
	  		if (showFlag) {
	  			showFlag = false;
	  			topBtn.stop().animate({'bottom' : '-200px'}, 200);
	  		}
	  	}

  });