const reverseString = str => str.split('').reverse().join('');

const updateReversedText = () => {
	const inputElement = document.getElementById('textInput');
	const outputElement = document.getElementById('reversedOutput');
	const inputValue = inputElement.value.trim();

	if (inputValue === '') {
		outputElement.innerHTML = '<span class="text-muted">El resultado aparecerá aquí...</span>';
		return;
	}

	const reversed = reverseString(inputValue);
	outputElement.innerHTML = `<span class="text-dark fw-bold">${reversed}</span>`;
};

const initializeApp = () => {
	const inputElement = document.getElementById('textInput');
	inputElement.addEventListener('input', updateReversedText);
	inputElement.focus();
};

document.addEventListener('DOMContentLoaded', initializeApp);
