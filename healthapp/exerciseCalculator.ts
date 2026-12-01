interface exerciseResult {
	periodLength: number
	trainingDays: number
	target: number
	average: number
	success: boolean
	rating: number
	ratingDescription: string
}

export function calculateExercises(targetHours: number, exerciseHours: number[]): exerciseResult {
	if (exerciseHours === undefined || targetHours === undefined) {
		throw new Error('parameters missing');
	}

	for (let i = 0; i < exerciseHours.length; i++) {
		if (isNaN(exerciseHours[i])) {
			throw new Error('malformatted parameters');
		}
	}

	if (!Number(targetHours)) {
		throw new Error('malformatted parameters');
	}

	const returnValues: exerciseResult = {
		periodLength: exerciseHours.length,
		trainingDays: 0,
		target: targetHours,
		average: 0,
		success: false,
		rating: 0,
		ratingDescription: ''
	};

	let sum = 0;
	let posDays = 0;
	for (let i = 0; i < exerciseHours.length; i++) {
		if (exerciseHours[i] > 0) {
			posDays += 1;
		}

		sum += exerciseHours[i]
	}

	returnValues.trainingDays = posDays
	returnValues.average = sum / exerciseHours.length
	returnValues.success = returnValues.average >= returnValues.target

	if (returnValues.success) {
		returnValues.rating = 3
		returnValues.ratingDescription = "Success goal met!"
	}
	else if (!returnValues.success && (returnValues.average * 0.5) >= (targetHours * 0.5)) {
		returnValues.rating = 2
		returnValues.ratingDescription = "At least half way there!"
	} else {
		returnValues.rating = 1
		returnValues.ratingDescription = "Not Close"
	}

	return returnValues
}

try {
	console.log(calculateExercises(Number(process.argv[2]), process.argv.slice(3).map(Number)));
} catch (error: unknown) {
	let errorMessage = 'Something bad happened.'
	if (error instanceof Error) {
		errorMessage += ' Error: ' + error.message;
	}
	console.log(errorMessage);
}
