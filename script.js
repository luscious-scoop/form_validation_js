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
		ValidationChecker.validator(firstNameInput, 'name');
	});

	lastNameInput.addEventListener('input', () => {
		ValidationChecker.validator(lastNameInput, 'name');
	});

	const hideError = (parentNode) => {
		removeErrorSpan(parentNode);
	};
	const ShowError = (parentNode, error) => {
		createErrorMsgSpan(parentNode, error);
	};

	return {
		ShowError,
		hideError,
	};
})();

const ValidationChecker = (function () {
	const inputErrorMsgs = {
		fieldEmpty: 'Field cannot be empty',
		includeNum: 'Name can not include a number',
		emailPattern: 'Please enter a valid email eg. scoop@gmail.com',
	};

	const emptyFieldChecker = (element) => {
		let satisfyConstraint = false;
		if (element.value !== '') {
			satisfyConstraint = true;
		}

		return satisfyConstraint;
	};

	const includesNumberChecker = (element) => {
		let numbers = new RegExp('([0-9]|[1-9][0-9]|[1-9][0-9][0-9])');
		let satisfyConstraint = false;
		if (!numbers.test(element.value)) {
			satisfyConstraint = true;
		}
		return satisfyConstraint;
	};

	const emailChecker = (element) => {
		let pattern = new RegExp(`^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$`);
		let satisfyConstraint = false;

		if (!pattern.test(element.value)) {
			satisfyConstraint = true;
		}
		return satisfyConstraint;
	};

	const validator = (element, type = 'name') => {
		if (type === 'name') {
			if (includesNumberChecker(element) && emptyFieldChecker(element)) {
				ScreenController.hideError(element.parentNode);

				element.setCustomValidity('');
			} else if (!includesNumberChecker(element)) {
				ScreenController.ShowError(
					element.parentNode,
					inputErrorMsgs.includeNum,
				);

				element.setCustomValidity(`${inputErrorMsgs.includeNum}`);
			} else {
				ScreenController.ShowError(
					element.parentNode,
					inputErrorMsgs.fieldEmpty,
				);
				element.setCustomValidity(`${inputErrorMsgs.fieldEmpty}`);
			}
			return;
		}
	};

	return {
		emptyFieldChecker,
		includesNumberChecker,
		validator,
	};
})();
