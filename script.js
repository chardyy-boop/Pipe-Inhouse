const questions = [
    {
        question: "The samples of bituminous, subbituminous, and Lignite coal have the HHV of about 30000, 20000, 10000 kJ/kg, respectively. The mass-based ash content of all three samples is 15%. Determine the heat content based ash of lignite coal in kg of ash/GJ.",
        answers: [
            { text: "15", correct: true },
            { text: "8.12", correct: false },
            { text: "10", correct: false },
            { text: "16", correct: false }
        ]
    },
    {
        question: "Determine the relative fuel to air ratio of a butane-fueled S.I engine operating with equivalence ratio of 0.87. Assume the fuel is fully burned within the cylinder.",
        answers: [
            { text: "0.65", correct: false },
            { text: "0.95", correct: false },
            { text: "0.87", correct: true },
            { text: "0.85", correct: false }
        ]
    },
    {
        question: "The mass of air in a room 3 x 5 x 20 m is known to be 350 kg. Determine the density of air in kg/m³.",
        answers: [
            { text: "1.167", correct: true },
            { text: "1.235", correct: false },
            { text: "2.032", correct: false },
            { text: "1.976", correct: false }
        ]
    },
    {
        question: "A certain gas has Cp = 1.968 and Cv = 1.507 kJ/kg-K. What is the molecular weight of the gas in kg/kmol?",
        answers: [
            { text: "14.56", correct: false },
            { text: "18.04", correct: true },
            { text: "12.45", correct: false },
            { text: "11.64", correct: false }
        ]
    },
    {
        question: "The mass of air in a room 3 x 5 x 20 m is known to be 350 kg. Determine the specific volume of air in m³/kg.",
        answers: [
            { text: "0.981", correct: false },
            { text: "0.927", correct: false },
            { text: "0.781", correct: false },
            { text: "0.857", correct: true }
        ]
    },
    {
        question: "A certain gas has Cp = 1.968 and Cv = 1.507 kJ/kg-K. What is the gas constant in kJ/kg-K?",
        answers: [
            { text: "0.461", correct: true },
            { text: "0.567", correct: false },
            { text: "0.205", correct: false },
            { text: "0.302", correct: false }
        ]
    },
    {
        question: "Compute the molecular weight of CH4.",
        answers: [
            { text: "12", correct: false },
            { text: "16", correct: true },
            { text: "18", correct: false },
            { text: "20", correct: false }
        ]
    },
    {
        question: "Air with initial condition of 16 psia and 64°F is brought to a final temperature of 208°F by a reversible non-flow process, PV^n = C. Find the work required in Btu/lb if n = infinity. (V = C)",
        answers: [
            { text: "0 Btu/lb", correct: true },
            { text: "10 Btu/lb", correct: false },
            { text: "18 Btu/lb", correct: false },
            { text: "12 Btu/lb", correct: false }
        ]
    },
    {
        question: "Gas mixed with percent mass are as follows 30% CO2 and 70% C2H4. Find the partial pressure of CO2 in kPa if total pressure is 105 kPa.",
        answers: [
            { text: "24.56 kPa", correct: false },
            { text: "32.5 kPa", correct: false },
            { text: "22.47 kPa", correct: true },
            { text: "12.98 kPa", correct: false }
        ]
    },
    {
        question: "What is the absolute pressure in kPa if a pressure gauge reading is at 35 psi?",
        answers: [
            { text: "342", correct: true },
            { text: "425", correct: false },
            { text: "512", correct: false },
            { text: "205", correct: false }
        ]
    },
    {
        question: "Propane (C3H8) gas is reacted with air in such a ratio that an analysis of the dry products of combustion gives 11.8% CO2, 2.7% O2, and 0.7% CO. Determine the no. of moles of propane which are reacted by a mole of oxygen supplied.",
        answers: [
            { text: "3.54", correct: false },
            { text: "4.17", correct: true },
            { text: "2.87", correct: false },
            { text: "5.27", correct: false }
        ]
    },
    {
        question: "One liter of water will absorb 0.043 kg of oxygen or 0.019 g of nitrogen. Atmospheric air is 20.9% oxygen by volume, and the remainder is assumed to be nitrogen. What is the mass of nitrogen that will be absorbed by 1 liter of water at NTP?",
        answers: [
            { text: "0.024", correct: false },
            { text: "0.056", correct: false },
            { text: "0.015", correct: true },
            { text: "0.035", correct: false }
        ]
    },
    {
        question: "The temperature of a body is 50 deg. F, what is the temperature in deg. C?",
        answers: [
            { text: "12", correct: false },
            { text: "10", correct: true },
            { text: "14.56", correct: false },
            { text: "12.35", correct: false }
        ]
    },
    {
        question: "The samples of bituminous, subbituminous, and Lignite coal have the HHV of about 30000, 20000, 10000 kJ/kg, respectively. The mass-based ash content of all three samples is 15%. Determine the heat content based ash of bituminous coal in kg of ash/GJ.",
        answers: [
            { text: "5", correct: true },
            { text: "7", correct: false },
            { text: "10", correct: false },
            { text: "8", correct: false }
        ]
    },
    {
        question: "The ultimate analysis of a sample of coal gave the following analysis by weight: 65% C, 6% H2, 1.5% S and 18% O2. Determine the HCV of this coal using Dulong's formula in kJ/kg.",
        answers: [
            { text: "20535", correct: false },
            { text: "45982", correct: false },
            { text: "27530", correct: true },
            { text: "39089", correct: false }
        ]
    },
    {
        question: "The samples of bituminous, sub-bituminous, and Lignite coal have the HHV of about 30000, 20000, 10000 kJ/kg, respectively. The mass-based ash content of all three samples is 15%. Determine the heat content based ash of sub-bituminous coal in kg of ash/GJ.",
        answers: [
            { text: "5.6", correct: false },
            { text: "4.7", correct: false },
            { text: "7.5", correct: true },
            { text: "6.4", correct: false }
        ]
    },
    {
        question: "Water at 25°C has a saturation vapor pressure of 3.1504 kPa. Liquid compound B (molecular weight of 52.135) at 25°C has a saturation vapor pressure of 7.2601 kPa. If 0.075 kg of liquid water are mixed with 0.045 kg of liquid compound B, what is the total number of moles of water?",
        answers: [
            { text: "4.17", correct: true },
            { text: "3.24", correct: false },
            { text: "5.64", correct: false },
            { text: "1.87", correct: false }
        ]
    },
    {
        question: "Water at 25°C has a saturation vapor pressure of 3.1504 kPa. Liquid compound B (molecular weight of 52.135) at 25°C has a saturation vapor pressure of 7.2601 kPa. If 0.075 kg of liquid water are mixed with 0.045 kg of liquid compound B, what is the total number of moles of compound B?",
        answers: [
            { text: "0.125", correct: false },
            { text: "0.786", correct: false },
            { text: "0.863", correct: true },
            { text: "0.792", correct: false }
        ]
    },
    {
        question: "A washery of a coal mine has a feed coal of 21% ash content. The clean product has an ash content of 18.7% and the sinks have an ash content of 41.2%. If the theoretical recovery is 91.6% for a product of the same ash level, calculate the performance of the washery in percent.",
        answers: [
            { text: "78.3", correct: false },
            { text: "95.6", correct: false },
            { text: "98.0", correct: true },
            { text: "89.6", correct: false }
        ]
    },
    {
        question: "A gas analysis is conducted in a preheater. The analysis of gas entering the preheater are 9.7% CO2, 4.0% O2, and 86.3% N2 while the analysis of gas leaving the preheater are 9.2% CO2, 4.9% O2 and 85.9% N2. The coal used has a carbon percentage of 75% by mass. Calculate the mass of air before the pre-heater per kg of coal fired.",
        answers: [
            { text: "29.45", correct: false },
            { text: "20.28", correct: true },
            { text: "32.67", correct: false },
            { text: "24.56", correct: false }
        ]
    },
    {
        question: "A gas analysis is conducted in a preheater. The analysis of gas entering the preheater are 9.2% CO2, 4.0% O2, and 86.3% N2 while the analysis of gas leaving the preheater are 9.2% CO2, 4.9% O2 and 85.9% N2. The coal used has a carbon percentage of 76% by mass. Calculate the mass of air after the preheater per kg of coal fired.",
        answers: [
            { text: "87.42", correct: false },
            { text: "21.57", correct: true },
            { text: "76.56", correct: false },
            { text: "20.67", correct: false }
        ]
    },
    {
        question: "The temperature of a body is 50 deg. F, what is the temperature in K?",
        answers: [
            { text: "283", correct: true },
            { text: "129", correct: false },
            { text: "314", correct: false },
            { text: "176", correct: false }
        ]
    },
    {
        question: "A 32 m high smoke stack of a certain power station discharges hot gases at 350 deg. C when the ambient temperature is 25 deg. C. lf 15 kg of air has been supplied per kg of coal burned, determine the velocity in m/s of hot gases considering a coefficient of 0.3.",
        answers: [
            { text: "7.40", correct: true },
            { text: "9.32", correct: false },
            { text: "5.43", correct: false },
            { text: "9.43", correct: false }
        ]
    },
    {
        question: "The temperature of a body is 50 deg. F, what is the temperature in deg. R?",
        answers: [
            { text: "624", correct: false },
            { text: "719", correct: false },
            { text: "510", correct: true },
            { text: "892", correct: false }
        ]
    },
    {
        question: "A 6.8 kg/h of propane (C3H8, MW = 44.097) is burned stoichiometrically in air. Determine the mass of dry carbon dioxide (CO2, MW = 44.011) in the product of combustion kg/hr?",
        answers: [
            { text: "23.6", correct: false },
            { text: "25.4", correct: false },
            { text: "20.4", correct: true },
            { text: "32.5", correct: false }
        ]
    },
    {
        question: "At an unknown process with air, the temperature decrease 590°F to 202°F. Find the change of enthalpy in Btu/lb.",
        answers: [
            { text: "(-) 93.1 (decrease)", correct: true },
            { text: "(+) 93.1 (increase)", correct: false },
            { text: "(+) 18.3 (increase)", correct: false },
            { text: "(-) 18.56 decrease", correct: false }
        ]
    },
    {
        question: "A coal has an ultimate analysis of 78% C, 4% H, 4% O2, and the rest ash. The flue gases are 15.6 deg. C and 101.3 kPa when sampled, and are 82% N2, 10% CO2, 7% O2, and 1% CO by volume. Determine the amount of air in percent required to burn 1 kg of coal under these conditions.",
        answers: [
            { text: "12.45", correct: false },
            { text: "10.45", correct: false },
            { text: "17.67", correct: true },
            { text: "16.23", correct: false }
        ]
    },
    {
        question: "A 600 MW coal-burning power plant of a Power Station in the Philippines uses bituminous coal with an HCV of 29,500 kJ/kg as fuel. If the mass-based ash content of the coal is 15%, calculate the ash production (in tonne/day). The HCV-based efficiency of the power plant is 35%.",
        answers: [
            { text: "872.15", correct: false },
            { text: "753.12", correct: true },
            { text: "671.22", correct: false },
            { text: "809.67", correct: false }
        ]
    },
    {
        question: "The 600 MW coal-burning power plant of a Power Station in the country uses bituminous coal with an HCV of 29,500 kJ/kg as fuel. If the mass-based ash content of the coal is 15%, calculate the coal consumption (in tonne/hr). The HCV-based efficiency of the power plant is 35%.",
        answers: [
            { text: "304.26", correct: false },
            { text: "290.45", correct: false },
            { text: "298.71", correct: false },
            { text: "209.20", correct: true }
        ]
    },
    {
        question: "An automobile tire with a volume of 0.6 cubic m is inflated to a gage pressure of 200 kPa. Calculate the mass in kg of air in the tire if the temperature is 20°C",
        answers: [
            { text: "2.14", correct: true },
            { text: "3.12", correct: false },
            { text: "4.31", correct: false },
            { text: "1.45", correct: false }
        ]
    },
    {
        question: "A coal is 65% carbon by weight. During combustion, 3% of the coal is lost in the ash pit. Combustion uses 9.87 lbm of air per pound of fuel. The flue gas analysis is 81.5% nitrogen, 9.5% carbon dioxide, and 9% oxygen. Calculate the actual air-fuel ratio.",
        answers: [
            { text: "16.44", correct: true },
            { text: "12.45", correct: false },
            { text: "14.67", correct: false },
            { text: "10.98", correct: false }
        ]
    },
    {
        question: "A pressurized can contains air at a gage pressure of 40 psi when the temperature is 70 deg. F. The can will burst when the gage pressure reaches 200 psi. At what temperature (in deg. F) will the can burst?",
        answers: [
            { text: "1254", correct: false },
            { text: "1356", correct: false },
            { text: "1185", correct: false },
            { text: "1620", correct: true }
        ]
    },
    {
        question: "A coal is 65% carbon by weight. During combustion, 3% of the coal is lost in the ash pit. Combustion uses 9.87 lbm of air per pound of fuel. The flue gas analysis is 81.5% nitrogen, 9.5% carbon dioxide, and 9% oxygen. Calculate the actual air-fuel ratio.",
        answers: [
            { text: "16.44", correct: true },
            { text: "18.56", correct: false },
            { text: "14.56", correct: false },
            { text: "12.45", correct: false }
        ]
    },
    {
        question: "The drive shaft in an automobile delivers 100 N-m of torque as it rotates at 3000 RPM. Determine the power in horsepower delivered.",
        answers: [
            { text: "32.5", correct: false },
            { text: "42.1", correct: true },
            { text: "35.6", correct: false },
            { text: "14.4", correct: false }
        ]
    },
    {
        question: "What is the stoichiometric air fuel ratio of gasoline and air?",
        answers: [
            { text: "16.57", correct: false },
            { text: "12.45", correct: false },
            { text: "10.65", correct: false },
            { text: "14.15", correct: true }
        ]
    },
    {
        question: "An internal combustion engine is normally fuel-injected with gasoline (C8H18; lower heating value of 54 MJ/kg). It is desired to switch to alcohol (C2H5OH; lower heating value of 27.7 MJ/kg). Minimal changes to the engine are to be made. The indicated and mechanical efficiencies are unchanged. Sufficient oxygen exists for complete combustion in all configurations. If the power output is to be unchanged, find the percentage change in specific fuel consumption.",
        answers: [
            { text: "98.7", correct: false },
            { text: "94.9", correct: true },
            { text: "85.2", correct: false },
            { text: "90.5", correct: false }
        ]
    },
    {
        question: "Methane with a heating value of 55.8 MJ/kg is burned with a 50% efficiency. If the heat of evaporation of any water vapor formed is recovered, approximately how much water (specific heat of 4.1868 kJ/kg-C) in kilogram can be heated from 15 deg. C to 95 deg. C when 200 L of methane at 288.9 K and 101.51 kPa are burned?",
        answers: [
            { text: "14.56", correct: false },
            { text: "11.29", correct: true },
            { text: "12.85", correct: false },
            { text: "14.56", correct: false }
        ]
    },
    {
        question: "Butane is burned with dry air at an air-fuel ratio of 20. Determine the percent excess air.",
        answers: [
            { text: "29.28", correct: true },
            { text: "32.42", correct: false },
            { text: "10.98", correct: false },
            { text: "32.45", correct: false }
        ]
    },
    {
        question: "Calculate the temperature (°R) after compression of air in an insulated cylinder from a volume of 6 cubic ft to a volume of 1.2 cubic ft. The initial temperature and pressure are 50 deg. F and 30 psia.",
        answers: [
            { text: "971", correct: true },
            { text: "915", correct: false },
            { text: "898", correct: false },
            { text: "987", correct: false }
        ]
    },
    {
        question: "A boiler uses fuel represented by C10H20 and is burned with 35% excess air. Determine the percent mass of nitrogen in the product of combustion.",
        answers: [
            { text: "73.01", correct: true },
            { text: "64.05", correct: false },
            { text: "52.09", correct: false },
            { text: "83.5", correct: false }
        ]
    },
    {
        question: "Water is flowing in a pipe that changes diameter from 20 to 40 mm. If the water in the 20-mm section has a velocity of 40 m/s, determine the velocity (m/s) in the 40-mm section.",
        answers: [
            { text: "10", correct: true },
            { text: "30", correct: false },
            { text: "20", correct: false },
            { text: "40", correct: false }
        ]
    },
    {
        question: "A fluidized bed combustion system having an output of 35 MW at 80% efficiency when using a coal of heating value 26 MJ/kg with a Sulphur content of 3.6% requires a particular limestone to be fed to it at a calcium Sulphur ratio of 3.0, so as to limit emissions of SO2 adequately. The limestone used contains 85% CaCO3. Determine the flow rate of Sulphur in kmol/min.",
        answers: [
            { text: "0.1135", correct: true },
            { text: "0.1285", correct: false },
            { text: "0.2184", correct: false },
            { text: "0.1896", correct: false }
        ]
    },
    {
        question: "Water is flowing in a pipe that changes diameter from 20 to 40 mm. If the water in the 20-mm section has a velocity of 40 m/s, determine the mass flux in kg/s.",
        answers: [
            { text: "14.45", correct: false },
            { text: "23.25", correct: false },
            { text: "10.45", correct: false },
            { text: "12.57", correct: true }
        ]
    },
    {
        question: "Consider that the Coal Dome of a coal-fired power plant can store coal that lasts for 100 days that will be used for the 300 MW coal-fired power plant having an efficiency of 30%. If the plant is fueled with the average coal consumed in the Philippines (in terms of the heat content of coal) in 2023, determine the capacity of the Coal Dome in tonne if the average HHV of the coal consumed is 29.3 MJ/kg.",
        answers: [
            { text: "295 x 10^3", correct: true },
            { text: "398 x 10^3", correct: false },
            { text: "209 x 10^3", correct: false },
            { text: "321 x 10^3", correct: false }
        ]
    },
    {
        question: "A 4.2% ionized 0.01M ammonia solution is prepared from ammonium hydroxide (NH4OH). Calculate the p(OH).",
        answers: [
            { text: "3.38", correct: true },
            { text: "2.45", correct: false },
            { text: "1.56", correct: false },
            { text: "4.34", correct: false }
        ]
    },
    {
        question: "A 1500-kg vehicle traveling at 30 m/s is brought to rest by impacting a shock absorber composed of a piston with small holes that moves in a cylinder containing water. Determine the work done in kJ due to the force of impact.",
        answers: [
            { text: "245", correct: false },
            { text: "564", correct: false },
            { text: "675", correct: true },
            { text: "109", correct: false }
        ]
    },
    {
        question: "An oil-fired boiler of a Power Station had a fuel analysis by mass: carbon 84%, hydrogen 10%, Sulphur 3.2%, Oxygen 1.6%, remainder incombustible. The analysis of dry flue gas by volume gave: combined CO2 and SO2 15.72%, O2 1%, there being no CO or SO3. Calculate per lbs fuel the mass of water vapor formed.",
        answers: [
            { text: "2.56", correct: false },
            { text: "1.98", correct: true },
            { text: "1.25", correct: false },
            { text: "1.09", correct: false }
        ]
    },
    {
        question: "2 lbs of air is compressed from 20 psia to 200 psia while maintaining the temperature constant at 100 deg. F. Calculate the heat transfer in Btu needed to accomplish this process.",
        answers: [
            { text: "- 193.5", correct: false },
            { text: "-176.7", correct: true },
            { text: "10.75", correct: false },
            { text: "123.7", correct: false }
        ]
    },
    {
        question: "If the exhaust gases of a hydrogen fueled engine contains 22.3% H2O, 7.44% O2 and 70.2% N2. At what equivalence is it operating?",
        answers: [
            { text: "0.686", correct: false },
            { text: "0.598", correct: true },
            { text: "0.892", correct: false },
            { text: "0.305", correct: false }
        ]
    },
    {
        question: "The ultimate analysis of a sample of coal gave the following analysis by weight: 65% C, 6% H2, 1.5% S. Determine the LCV of this coal in Btu/lb using Dulong's.",
        answers: [
            { text: "11262.40", correct: true },
            { text: "12346.54", correct: false },
            { text: "16404.50", correct: false },
            { text: "15419.60", correct: false }
        ]
    }
];

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const randomizeToggle = document.getElementById('randomize-toggle');
const questionEl = document.getElementById('question');
const answerButtonsEl = document.getElementById('answer-buttons');
const progressEl = document.getElementById('progress');
const questionCountEl = document.getElementById('question-count');
const scoreDisplayEl = document.getElementById('score-display');
const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});
restartBtn.addEventListener('click', startQuiz);

function startQuiz() {
    startScreen.classList.add('hide');
    resultScreen.classList.add('hide');
    quizScreen.classList.remove('hide');

    score = 0;
    currentQuestionIndex = 0;
    scoreDisplayEl.innerText = `Score: ${score}`;

    if (randomizeToggle.checked) {
        shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    } else {
        shuffledQuestions = [...questions];
    }

    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
    updateProgress();
}

function showQuestion(question) {
    questionCountEl.innerText = `Question ${currentQuestionIndex + 1}/${shuffledQuestions.length}`;
    questionEl.innerText = question.question;

    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn', 'answer-btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsEl.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hide');
    while (answerButtonsEl.firstChild) {
        answerButtonsEl.removeChild(answerButtonsEl.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    // Prevent multiple selections
    if (selectedBtn.disabled) return;

    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        score++;
        scoreDisplayEl.innerText = `Score: ${score}`;
        selectedBtn.classList.add('correct');
    } else {
        selectedBtn.classList.add('wrong');
    }

    Array.from(answerButtonsEl.children).forEach(button => {
        button.disabled = true; // Disable all buttons
        if (button.dataset.correct === "true") {
            button.classList.add('correct'); // Show correct answer
        }
    });

    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextBtn.classList.remove('hide');
    } else {
        setTimeout(showResults, 1500);
    }
}

function updateProgress() {
    const progressPercentage = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
    progressEl.style.width = `${progressPercentage}%`;
}

function showResults() {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    finalScoreEl.innerText = score;

    const percentage = (score / shuffledQuestions.length) * 100;
    if (percentage >= 80) {
        resultMessageEl.innerText = "Outstanding Performance! You're an Engineering Master!";
        resultMessageEl.style.color = "#2ecc71";
    } else if (percentage >= 60) {
        resultMessageEl.innerText = "Good job! You have a solid understanding.";
        resultMessageEl.style.color = "#f1c40f";
    } else {
        resultMessageEl.innerText = "Keep studying! Review the material and try again.";
        resultMessageEl.style.color = "#e74c3c";
    }
}
