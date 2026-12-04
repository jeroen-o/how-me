// jQuery plugin to prevent double submission of forms
jQuery.fn.preventDoubleSubmission = function () {
	$(this).on('submit', function (e) {
		var $form = $(this);

		if ($form.data('submitted') === true) {
			// Previously submitted - don't submit again
			e.preventDefault();
		} else {
			// Mark it so that the next submit can be ignored
			// ADDED requirement that form be valid
			if ($form.valid()) {
				$form.data('submitted', true);
			}
		}
	});

	// Keep chainability
	return this;
};

// Use it like this:
//$('form').preventDoubleSubmission();
// If there are AJAX forms that should be allowed to submit multiple times per page load, you can give them a class indicating that, then exclude them from your selector like this:
//$('form:not(.js-allow-double-submission)').preventDoubleSubmission();


handleLoginForm = function () {
	if (!$("#login_form") || $("#login_form").length == 0) return false;


	// validate the comment form when it is submitted
	$("#login_form").validate({
		//debug: true,
		//ignore: "",
		rules: {
			email_address: {
				required: true,
				email: true
			},
			password: 'required'
		},
		messages: {
			email_address: 'Vul alstublieft uw e-mailadres in',
			password: 'Vul alstublieft uw wachtwoord in'
		}
	});
}

handlePasswordForm = function () {
	if (!$("#password_form") || $("#password_form").length == 0) return false;


	// validate the comment form when it is submitted
	$("#password_form").validate({
		//debug: true,
		//ignore: "",
		rules: {
			email_address: {
				required: true,
				email: true
			}
		},
		messages: {
			email_address: 'Vul alstublieft uw e-mailadres in'
		}
	});
}

handleContactForm = function () {
	if (!$("#contact_form") || $("#contact_form").length == 0) return false;

	// validate the comment form when it is submitted
	$("#contact_form").validate({
		//debug: true,
		rules: {
			name: 'required',
			email_address: {
				required: true,
				email: true
			},
			subject: 'required',
			question: 'required'
		},
		messages: {
			name: 'Vul alstublieft uw naam in',
			email_address: 'Vul alstublieft uw e-mailadres in',
			subject: 'Vul alstublieft dit veld in',
			question: 'Vul alstublieft je vraag in'
		}
	});
}



$(document).ready(function () {
	handleLoginForm();
	handlePasswordForm();

	handleContactForm();

	function toggleMenu() {
		$('body').toggleClass('menu-is-open');
		$('.js-toggle-menu').toggleClass('open');
	}

	$('.js-toggle-menu').click(function () {
		toggleMenu();
	});

	$(window).resize(function () {
		// Controleer of het menu open is
		if ($('body').hasClass('menu-is-open')) {
			// Reset de menu- en knopstatus
			$('body').removeClass('menu-is-open');
			$('.js-toggle-menu').removeClass('open');
		}
	});

	$(".js-accordion__item .accordion__heading").click(function (e) {
		e.preventDefault();
		var $accordionItem = $(this).closest('.js-accordion__item');
		var $accordionBody = $accordionItem.find('.accordion__body');

		// Als het geklikte item al open is, sluit het dan
		if ($accordionItem.hasClass("accordion__item--open")) {
			$accordionBody.slideUp(function () {
				$accordionItem.removeClass("accordion__item--open");
			});
		} else {
			// Sluit alle andere geopende items
			$(".js-accordion__item").not($accordionItem).removeClass("accordion__item--open");
			$(".accordion__body").not($accordionBody).slideUp();

			// Open het geklikte item
			$accordionBody.slideDown(function () {
				$accordionItem.addClass("accordion__item--open");

				// Scroll naar het geklikte item als dat nodig is
			});
		}
	});


});
