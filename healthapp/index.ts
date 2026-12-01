import express from 'express';
import {calculateBmi} from './bmiCalculator.ts';
import {calculateExercises} from './exerciseCalculator.ts';

const app = express();
app.use(express.json());

interface ExerciseRequestBody {
	daily_exercises: number[];
	target: number;
}

app.get('/hello', (_req, res) => {
	res.send('Hello Full Stack!');
});

app.get('/bmi', (_req, res) => {
	try {
		const height = Number(_req.query.height);
		const weight = Number(_req.query.weight);

		res.json({
			weight,
			height,
			bmi: calculateBmi(height, weight)
		});
	} catch (error: unknown) {
		let errorMessage = ''
		if (error instanceof Error) {
			errorMessage += error.message;
		}
		console.log(errorMessage)

		res.status(400).json({
			error: errorMessage
		});
	}
});

app.post('/exercises', (req: Request<{}, {}, ExerciseRequestBody>, res) => {
	try {
		const { target, daily_exercises } = req.body
		const result = calculateExercises(target, daily_exercises );

		res.json(result);
	} catch (error: unknown) {
		let errorMessage = ''
		if (error instanceof Error) {
			errorMessage += error.message;
		}
		console.log(errorMessage)

		res.status(400).json({
			error: errorMessage
		});
	}


});

const PORT = 3000;

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});