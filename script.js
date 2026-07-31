const ScreenController = (function () {
	// inputs references

	const firstNameInput = document.querySelector('#first-name');
	const lastNameInput = document.querySelector('#last-name');
	const emailInput = document.querySelector('#email');
	const selectInput = document.querySelector('#country');
	const postalCodeInput = document.querySelector('#postal-code');
	const passwordInput = document.querySelector('#password');
	const confirmPasswordInput = document.querySelector('#confirm-password');
	const submitBtn = document.querySelector('.submit-btn');

	// input containers

	const firstNameContainer = document.querySelector('.first-name-field');

	const lastNameContainer = document.querySelector('.last-name-field');

	const emailContainer = document.querySelector('.email-field-container');

	const countryContainer = document.querySelector('.country-field');
	const postalCodeContainer = document.querySelector('.postal-code-field');

	const passwordContainer = document.querySelector('.pw-container');
	const passwordIcon = passwordContainer.querySelector('img');

	const confirmPasswordContainer = document.querySelector(
		'.confirm-pw-container',
	);
	const confirmPasswordIcon = confirmPasswordContainer.querySelector('img');

	const form = document.querySelector('form');

	const getForm = () => form;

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
		ValidationChecker.validator(firstNameInput, 'field', 'number');
	});

	lastNameInput.addEventListener('input', () => {
		ValidationChecker.validator(lastNameInput, 'field', 'number');
	});

	emailInput.addEventListener('input', () => {
		ValidationChecker.validator(emailInput, true, false, true);
	});

	passwordInput.addEventListener('input', () => {
		ValidationChecker.validator(passwordInput, true, false, false, true);
	});

	passwordInput.addEventListener('focusout', () => {
		if (confirmPasswordInput.value !== '') {
			ValidationChecker.validator(
				confirmPasswordInput,
				true,
				false,
				false,
				true,
				passwordInput,
				true,
			);
		}
	});

	confirmPasswordInput.addEventListener('input', () => {
		console.log('here');
		ValidationChecker.validator(
			confirmPasswordInput,
			true,
			false,
			false,
			true,
			passwordInput,
			true,
		);
	});

	const hideError = (parentNode) => {
		removeErrorSpan(parentNode);
	};
	const ShowError = (parentNode, error) => {
		createErrorMsgSpan(parentNode, error);
	};

	const toggleShowHidePassword = (icon, inputElement) => {
		console.log(icon.src);
		if (inputElement.type === 'password') {
			icon.src = './icons/hide.png';
			inputElement.type = 'text';
			console.log('here');
		} else {
			icon.src = './icons/view.png';
			inputElement.type = 'password';
			console.log('lol');
		}
	};

	passwordIcon.addEventListener('click', () => {
		toggleShowHidePassword(passwordIcon, passwordInput);
	});

	console.log(passwordIcon);

	confirmPasswordIcon.addEventListener('click', () => {
		toggleShowHidePassword(confirmPasswordIcon, confirmPasswordInput);
	});

	const getCountryField = () => selectInput;
	const getPostalCodeField = () => postalCodeInput;

	selectInput.addEventListener('change', () => {
		if (selectInput.value !== '') {
			hideError(selectInput.parentNode);
			selectInput.setCustomValidity('');
			postalCodeInput.disabled = false;
		} else {
			postalCodeInput.disabled = true;
			postalCodeInput.value = '';
		}

		postalCodeInput.value = '';
		hideError(postalCodeInput.parentNode);
		postalCodeInput.setCustomValidity('');
	});

	postalCodeInput.addEventListener('input', () => {
		ValidationChecker.checkPostalCode();
	});

	form.addEventListener('submit', (e) => {
		e.preventDefault();
		ValidationChecker.validateAll();
	});

	const getFirstNameInput = () => firstNameInput;
	const getLastNameInput = () => lastNameInput;
	const getPasswordInput = () => passwordInput;
	const getConfirmPasswordInput = () => confirmPasswordInput;
	const getEmailInput = () => emailInput;
	return {
		ShowError,
		hideError,
		getForm,
		getCountryField,
		getPostalCodeField,
		getFirstNameInput,
		getLastNameInput,
		getPasswordInput,
		getConfirmPasswordInput,
		getEmailInput,
	};
})();

const ValidationChecker = (function () {
	const inputErrorMsgs = {
		fieldEmpty: 'Field cannot be empty',
		includeNum: 'Name can not include a number',
		emailPattern: 'Please enter a valid email eg. scoop@gmail.com',
		pwPattern:
			'password must contain minimum  of eight characters, at least one uppercase letter, one lowercase letter , one number and one special character',
		pwMatch: 'Password Should Match',
		countrySelect: 'Please select a country',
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
		const emailRegExp =
			/^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)*$/i;
		let satisfyConstraint = false;

		if (emailRegExp.test(element.value)) {
			satisfyConstraint = true;
		}

		return satisfyConstraint;
	};

	const passwordMatchChecker = (password, confirmPassword) => {
		let satisfyConstraint = false;
		if (password.value !== '' && password.value === confirmPassword.value) {
			satisfyConstraint = true;
			console.log('condition');
		}
		return satisfyConstraint;
	};

	const passwordPatternChecker = (element) => {
		let satisfyConstraint = false;
		let regex =
			/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;

		if (regex.test(element.value)) {
			satisfyConstraint = true;
		}

		return satisfyConstraint;
	};

	const validator = (
		element,
		field = false,
		number = false,
		email = false,
		passwordPattern = false,
		secondElement = false,
		passwordMatch = false,
	) => {
		let emptyFieldConstraint = false;
		let notIncludeNumberConstraint = false;
		let emailValidConstraint = false;
		let passwordPatternConstraint = false;
		let passwordMatchConstraint = false;
		let error = false;
		if (field) {
			emptyFieldConstraint = emptyFieldChecker(element);

			if (!emptyFieldConstraint && !error) {
				error = inputErrorMsgs.fieldEmpty;
			}
		}
		if (number) {
			notIncludeNumberConstraint = includesNumberChecker(element);

			if (!notIncludeNumberConstraint && !error) {
				error = inputErrorMsgs.includeNum;
			}
		}
		if (email) {
			emailValidConstraint = emailChecker(element);

			if (!emailValidConstraint && !error) {
				error = inputErrorMsgs.emailPattern;
			}
		}

		if (passwordPattern) {
			passwordPatternConstraint = passwordPatternChecker(element);

			if (!passwordPatternConstraint && !error) {
				error = inputErrorMsgs.pwPattern;
			}
		}

		if (passwordMatch && secondElement) {
			passwordMatchConstraint = passwordMatchChecker(
				secondElement,
				element,
			);

			if (!passwordMatchConstraint && !error) {
				error = inputErrorMsgs.pwMatch;
			}
		}

		if (!error) {
			ScreenController.hideError(element.parentNode);
			element.setCustomValidity('');
		} else {
			ScreenController.ShowError(element.parentNode, error);
			element.setCustomValidity(`${error}`);
		}

		return error;
	};

	function checkPostalCode() {
		// For each country, defines the pattern that the postal code has to follow
		const constraints = {
			ch: [
				'^(CH-)?\\d{4}$',
				'Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950',
			],
			fr: [
				'^(F-)?\\d{5}$',
				'French postal codes must have exactly 5 digits: e.g. F-75012 or 75012',
			],
			de: [
				'^(D-)?\\d{5}$',
				'German postal codes must have exactly 5 digits: e.g. D-12345 or 12345',
			],
			nl: [
				'^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$',
				'Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS',
			],
		};

		// Read the country id
		const country = ScreenController.getCountryField().value;
		const postalCodeField = ScreenController.getPostalCodeField();

		// Build the constraint checker
		const constraint = new RegExp(constraints[country][0], '');
		console.log(constraint);

		if (constraint.test(postalCodeField.value)) {
			// The postal code follows the constraint, we use the ConstraintAPI to tell it
			postalCodeField.setCustomValidity('');
			ScreenController.hideError(postalCodeField.parentNode);
			return true;
		} else {
			// The postal code doesn't follow the constraint, we use the ConstraintAPI to
			// give a message about the format required for this country
			postalCodeField.setCustomValidity(constraints[country][1]);
			ScreenController.ShowError(
				postalCodeField.parentNode,
				constraints[country][1],
			);
			return false;
		}
	}

	const validateAll = () => {
		let countryConstraint = false;
		let postalConstraint = false;
		let firstNameConstraint;
		let lastNameConstraint;
		let emailConstraint;
		let passwordConstraint;
		let confirmPasswordConstraint;
		const countryInput = ScreenController.getCountryField();
		if (countryInput.value === '') {
			ScreenController.ShowError(
				countryInput.parentNode,
				inputErrorMsgs.countrySelect,
			);
			countryInput.setCustomValidity(`${inputErrorMsgs.countrySelect}`);
		} else {
			ScreenController.hideError(countryInput.parentNode);
			countryInput.setCustomValidity('');
			countryConstraint = true;
		}

		const firstNameInput = ScreenController.getFirstNameInput();
		const lastNameInput = ScreenController.getLastNameInput();
		const emailInput = ScreenController.getEmailInput();
		const passwordInput = ScreenController.getPasswordInput();
		const confirmPasswordInput = ScreenController.getConfirmPasswordInput();
		const postalCodeInput = ScreenController.getPostalCodeField();

		firstNameConstraint = ValidationChecker.validator(
			firstNameInput,
			'field',
			'number',
		);
		lastNameConstraint = ValidationChecker.validator(
			lastNameInput,
			'field',
			'number',
		);
		emailConstraint = ValidationChecker.validator(
			emailInput,
			true,
			false,
			true,
		);

		passwordConstraint = ValidationChecker.validator(
			passwordInput,
			true,
			false,
			false,
			true,
		);

		confirmPasswordConstraint = ValidationChecker.validator(
			confirmPasswordInput,
			true,
			false,
			false,
			true,
			passwordInput,
			true,
		);
		if (
			postalCodeInput.value === '' &&
			postalCodeInput.disabled === false
		) {
			ScreenController.ShowError(
				postalCodeInput.parentNode,
				inputErrorMsgs.fieldEmpty,
			);
			postalCodeInput.setCustomValidity(`${inputErrorMsgs.fieldEmpty}`);
		} else if (postalCodeInput.value !== '' && countryInput.value !== '') {
			postalConstraint = checkPostalCode();
		}

		if (
			!firstNameConstraint &&
			!lastNameConstraint &&
			!emailConstraint &&
			!passwordConstraint &&
			!confirmPasswordConstraint &&
			countryConstraint &&
			postalConstraint
		) {
			alert('Form Submitted. Thank You!');
		}
	};

	return {
		emptyFieldChecker,
		includesNumberChecker,
		validator,
		checkPostalCode,
		validateAll,
	};
})();
