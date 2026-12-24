/* ==========================================================
   ボーテ式ホワイトニングLP 専用スクリプト
   対象テンプレート：page-whitening-lp.php
   必要なライブラリ：jQuery / slick / anime.js / AOS
   ========================================================== */
(function ($) {

	var pcQuery = window.matchMedia('(min-width: 768px)');

	// PCでは電話番号リンクを無効にする
	$(function () {
		var ua = navigator.userAgent.toLowerCase();
		var isMobile = /iphone/.test(ua) || /android(.+)?mobile/.test(ua);
		if (!isMobile) {
			$('a[href^="tel:"]').on('click', function (e) {
				e.preventDefault();
			});
		}
	});

	// iPad判定
	$(function () {
		var ua = window.navigator.userAgent.toLowerCase();
		if (ua.indexOf('ipad') > -1 || (ua.indexOf('macintosh') > -1 && 'ontouchend' in document)) {
			$('.wlp-mv').addClass('is-tablet');
		}
	});

	// ページ内リンクのスムーススクロール
	$(function () {
		var offsetY = -10;
		var time = 500;
		$('a[href^="#"]').on('click', function () {
			var target = $(this.hash);
			if (!target.length) return;
			var targetY = target.offset().top + offsetY;
			$('html,body').animate({ scrollTop: targetY }, time, 'swing');
			return false;
		});
	});

	// ページ先頭へ戻るボタン（PC）
	$(function () {
		if (pcQuery.matches) {
			$('.wlp-pagetop').hide();
			$(window).on('scroll', function () {
				var s = $(this).scrollTop();
				var m = 100;
				if (s > m) {
					$('.wlp-pagetop').fadeIn('slow');
				} else if (s < m) {
					$('.wlp-pagetop').fadeOut('slow');
				}
			});
		}
	});

	// フッター手前でページ先頭ボタンを止める
	$(function () {
		$(window).on('scroll', function () {
			var scrollHeight = $(document).height();
			var scrollPosition = $(window).height() + $(window).scrollTop();
			var footHeight = -35 + $('footer .wlp-copyright').innerHeight();
			if (scrollHeight - scrollPosition <= footHeight) {
				$('.wlp-pagetop').css({
					'position': 'absolute',
					'bottom': footHeight
				});
			} else {
				$('.wlp-pagetop').css({
					'position': 'fixed',
					'bottom': ''
				});
			}
		});
	});

	// スマホメニューの開閉
	$(function () {
		$('.wlp-gnav-btn, .wlp-gnav-sp li > a, .wlp-gnav-bg').on('click', function () {
			$('body').toggleClass('wlp-nav-open');
		});
	});

	// 追従ナビ（PC）：上方向にスクロールしたときだけ表示
	$(window).on('load resize', function () {
		if (pcQuery.matches) {
			var h = $('header').outerHeight();
			var h2 = $('header').outerHeight();
			var fixNav = '.wlp-fixnav';
			$(window).on('scroll', function () {
				var s = $('main').offset().top;
				if (s > h) {
					if (s > h2) {
						$(fixNav).removeClass('is-fixed');
					} else {
						$(fixNav).addClass('is-fixed');
					}
				} else if (s < h) {
					$(fixNav).removeClass('is-fixed');
				}
				h2 = $(this).scrollTop();
			});
		}
	});

	// メインビジュアル
	$(function () {
		$('.wlp-mv .wlp-mv-slide').slick({
			arrows: false,
			autoplay: true,
			adaptiveHeight: true,
			slidesToShow: 1,
			slidesToScroll: 1,
			autoplaySpeed: 5000,
			pauseOnFocus: false,
			pauseOnHover: false,
			draggable: false,
			fade: true,
			speed: 1200
		});
	});
	$(window).on('load', function () {
		anime({
			targets: '.wlp-mv .wlp-mv-slide',
			opacity: 1,
			easing: 'easeOutQuad'
		});
	});

	// 症例スライダー
	$(function () {
		$('.wlp-case-slider .wlp-case-slides').slick({
			autoplay: true,
			arrows: true,
			autoplaySpeed: 5000,
			slidesToShow: 1,
			slidesToScroll: 1,
			fade: false,
			waitForAnimate: false,
			dots: false,
			speed: 1000,
			draggable: true,
			centerMode: true,
			variableWidth: false,
			centerPadding: 0,
			adaptiveHeight: false,
			responsive: [
				{
					breakpoint: 1400,
					settings: {
						centerPadding: '0',
						variableWidth: false
					}
				}
			]
		});
	});

	// 症例の詳細（more）の開閉
	$(function () {
		var openClass = 'is-open';
		$('.wlp-accordion-toggle').on('click', function () {
			if ($(this).hasClass(openClass)) {
				$(this).removeClass(openClass);
				$(this).next('.wlp-accordion-item').slideUp();
			} else {
				$(this).addClass(openClass);
				$(this).next('.wlp-accordion-item').slideDown();
			}
		});
	});

	// 院内写真の流れるスライダー
	$(function () {
		$('.wlp-photo-slider ul').slick({
			arrows: false,
			autoplay: true,
			adaptiveHeight: true,
			slidesToShow: 4.75,
			autoplaySpeed: 0,
			pauseOnFocus: false,
			pauseOnHover: false,
			draggable: false,
			cssEase: 'linear',
			speed: 25000,
			responsive: [
				{
					breakpoint: 767,
					settings: {
						slidesToShow: 2
					}
				}
			]
		});
	});

	// スクロールに合わせた表示アニメーション
	document.addEventListener('DOMContentLoaded', function () {
		AOS.init({
			startEvent: 'load',
			offset: 200,
			duration: 500,
			easing: 'ease-in-sine',
			delay: 10
		});
	});

})(jQuery);
