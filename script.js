const ScreenController = (function () {
	// inputs references

	const firstNameInput = document.querySelector('#first-name');
	const lastNameInput = document.querySelector('#last-name');
	const emailInput = document.querySelector('#email');
	const selectInput = document.querySelector('#country');
	const postalCodeInput = document.querySelector('#postal-code');
	const passwordInput = document.querySelector('#password');
	const confirmPasswordInput = document.querySelector('#confirm-password');

	// input containers

	const firstNameContainer = document.querySelector('.first-name-field');

	const lastNameContainer = document.querySelector('.last-name-field');

	const emailContainer = document.querySelector('.email-field-container');

	const countryContainer = document.querySelector('.country-field');
	const postalCodeContainer = document.querySelector('.postal-code-field');

	const passwordContainer = document.querySelector('.pw-container');
	const confirmPasswordContainer = document.querySelector(
		'.confirm-pw-container',
	);

	const removeErrorSpan = (container) => {
		const errorSpan = container.querySelector('span');
		if (errorSpan) {
			container.removeChild(errorSpan);
		}
	};

	const createErrorMsgSpan = (container, msg) => {
		removeErrorSpan(container);
		const errorSpan = document.createElement('span');
		errorSpan.classList.add('error-msg');

		errorSpan.textContent = msg;
		container.appendChild(errorSpan);
	};

	firstNameInput.addEventListener('input', () => {
		ValidationChecker.emptyFieldChecker(firstNameInput);
	});

	lastNameInput.addEventListener('input', () => {
		ValidationChecker.emptyFieldChecker(lastNameInput);
	});

	firstNameInput.addEventListener('focusout', () => {
		ValidationChecker.emptyFieldChecker(firstNameInput);
	});

	lastNameInput.addEventListener('focusout', () => {
		ValidationChecker.emptyFieldChecker(lastNameInput);
	});

	return {
		createErrorMsgSpan,
		removeErrorSpan,
	};
})();

const ValidationChecker = (function () {
	const inputErrorMsgs = {
		fieldEmpty: 'Field cannot be empty',
	};

	const emptyFieldChecker = (element) => {
		if (element.value === '') {
			ScreenController.createErrorMsgSpan(
				element.parentNode,
				inputErrorMsgs.fieldEmpty,
			);
		} else {
			ScreenController.removeErrorSpan(element.parentNode);
		}
	};

	return {
		emptyFieldChecker,
	};
})();
