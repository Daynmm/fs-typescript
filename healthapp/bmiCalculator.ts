
export const calculateBmi = (height: number, weight: number)=> {
	const bmi = (((weight / (height * height)) * 10000));

	if (isNaN(height) || isNaN(weight)) {
		throw new Error('malformatted parameters');
	}

	if (bmi < 18.5) {
		return "Underweight"
	}
	else if (bmi >= 18.5 && bmi <= 24.9) {
		return "Optimal Range"
	}
	else if (bmi >= 25 && bmi <= 29.9) {
		return "Overweight"
	}
	else if (bmi >= 30) {
		return "Obese"
	}
	else {
		throw new Error('Could not complete BMI calculation');
	}
}

try {
	console.log(calculateBmi(Number(process.argv[2]), Number(process.argv[3])));
} catch (error: unknown) {
	let errorMessage = 'Something bad happened.'
	if (error instanceof Error) {
		errorMessage += ' Error: ' + error.message;
	}
	console.log(errorMessage);
}