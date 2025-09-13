(function ($) {
	"use strict";

	/*=========================
	PRELOADER JS
	===========================*/
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});

	// sticky
	var wind = $(window);
	var sticky = $('.header-area');
	var holder = $('.header-holder')

	holder.css('height', sticky.height())
	wind.on('resize', function () {
		holder.css('height', sticky.height())
	});
	wind.on('scroll', function () {
		var scroll = wind.scrollTop();
		if (scroll < 150) {
		sticky.removeClass('sticky');
		} else {
		sticky.addClass('sticky');
		}
	});


	/*=========================
	hero-slider
	===========================*/
	$('.hero-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
	});

	// applyLergestheight
	window.addEventListener('load',()=>{
		applyLergestheight(document.querySelectorAll('.service-bx'))
		applyLergestheight(document.querySelectorAll('.about-link'))
	})
	window.addEventListener('resize',()=>{
		applyLergestheight(document.querySelectorAll('.service-bx'))
		applyLergestheight(document.querySelectorAll('.about-link'))
	})
	function applyLergestheight(items) {
		const itemheight = []
		items.forEach(item => {
			itemheight.push(item.getBoundingClientRect().height)
		});
		items.forEach(item => {
			item.style.height = Math.max.apply(null, itemheight) + 'px'
		});
	}
	

	
	// if has child
	const mainMenu = document.querySelectorAll('.mainmenu')
	mainMenu.forEach(menu => {
		const mainMenuLink = menu.querySelectorAll('li')
		const hamburger = document.querySelector('.hamburger')
		hamburger.addEventListener('click', ()=>{
			menu.classList.toggle('active')
		})
		window.addEventListener('click', (e)=>{
			let t = e.target
			console.log(!t.closest('.hamburger'));
			if (!t.closest('.mainmenu') && !t.closest('.hamburger')) {
				menu.classList.remove('active')
			}
		})
		mainMenuLink.forEach(item => {
			if (item.contains(item.querySelector('.submenu'))) {
				item.classList.add('has-child');
				let btn = document.createElement('BUTTON');
				btn.classList.add('menu-link-icon')
				item.appendChild(btn);
	
				let submenu = item.querySelector('.submenu')
				let link = item.querySelector('.menu-link-icon')
				link.addEventListener('click', ()=>{
					item.classList.toggle('active')
					slideToggle(submenu);
				})
				window.addEventListener('resize', ()=>{
					if (window.matchMedia("(max-width: 767px)").matches) {
						submenu.style.display = 'none'
					}else{
						submenu.style.display = 'block'
					}
				})
			}
		});


	});


	
    /* SLIDE UP */
    let slideUp = (target, duration = 300) => {

        target.style.transitionProperty = 'height, margin, padding';
        target.style.transitionDuration = duration + 'ms';
        target.style.boxSizing = 'border-box';
        target.style.height = target.offsetHeight + 'px';
        target.offsetHeight;
        target.style.overflow = 'hidden';
        target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        window.setTimeout( () => {
              target.style.display = 'none';
              target.style.removeProperty('height');
              target.style.removeProperty('padding-top');
              target.style.removeProperty('padding-bottom');
              target.style.removeProperty('margin-top');
              target.style.removeProperty('margin-bottom');
              target.style.removeProperty('overflow');
              target.style.removeProperty('transition-duration');
              target.style.removeProperty('transition-property');
              //alert("!");
        }, duration);
    }

    /* SLIDE DOWN */
    let slideDown = (target, duration = 300) => {

        target.style.removeProperty('display');
        let display = window.getComputedStyle(target).display;
        if (display === 'none') display = 'block';
        target.style.display = display;
        let height = target.offsetHeight;
        target.style.overflow = 'hidden';
        target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        target.offsetHeight;
        target.style.boxSizing = 'border-box';
        target.style.transitionProperty = "height, margin, padding";
        target.style.transitionDuration = duration + 'ms';
        target.style.height = height + 'px';
        target.style.removeProperty('padding-top');
        target.style.removeProperty('padding-bottom');
        target.style.removeProperty('margin-top');
        target.style.removeProperty('margin-bottom');
        window.setTimeout( () => {
          target.style.removeProperty('height');
          target.style.removeProperty('overflow');
          target.style.removeProperty('transition-duration');
          target.style.removeProperty('transition-property');
        }, duration);
    }

    /* TOOGLE */
    var slideToggle = (target, duration = 300) => {
        if (window.getComputedStyle(target).display === 'none') {
          return slideDown(target, duration);
        } else {
          return slideUp(target, duration);
        }
    }


	
})(jQuery);