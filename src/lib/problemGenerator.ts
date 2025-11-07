type ProblemTemplate = {
  question: string;
  answer: string;
  explanation: string;
};

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateProblem = (topicName: string, difficulty: 'easy' | 'medium' | 'hard'): ProblemTemplate => {
  const difficultyMultiplier = difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 3;

  switch (topicName) {
    case 'Addition & Subtraction':
      return generateAdditionSubtraction(difficultyMultiplier);
    case 'Multiplication & Division':
      return generateMultiplicationDivision(difficultyMultiplier);
    case 'Fractions':
      return generateFractions(difficultyMultiplier);
    case 'Shapes & Geometry':
      return generateShapesGeometry(difficultyMultiplier);
    case 'Algebra':
      return generateAlgebra(difficultyMultiplier);
    case 'Geometry':
      return generateGeometry(difficultyMultiplier);
    case 'Trigonometry':
      return generateTrigonometry(difficultyMultiplier);
    case 'Statistics':
      return generateStatistics(difficultyMultiplier);
    case 'Calculus I':
      return generateCalculus(difficultyMultiplier);
    case 'Linear Algebra':
      return generateLinearAlgebra(difficultyMultiplier);
    case 'Differential Equations':
      return generateDifferentialEquations(difficultyMultiplier);
    case 'Advanced Statistics':
      return generateAdvancedStatistics(difficultyMultiplier);
    case 'Real Analysis':
      return generateRealAnalysis(difficultyMultiplier);
    case 'Abstract Algebra':
      return generateAbstractAlgebra(difficultyMultiplier);
    case 'Complex Analysis':
      return generateComplexAnalysis(difficultyMultiplier);
    case 'Topology':
      return generateTopology(difficultyMultiplier);
    default:
      return { question: 'What is 1 + 1?', answer: '2', explanation: '1 plus 1 equals 2' };
  }
};

function generateAdditionSubtraction(difficulty: number): ProblemTemplate {
  const max = difficulty * 10;
  const a = random(1, max);
  const b = random(1, max);
  const isAddition = Math.random() > 0.5;

  if (isAddition) {
    return {
      question: `What is ${a} + ${b}?`,
      answer: String(a + b),
      explanation: `${a} + ${b} = ${a + b}`
    };
  } else {
    const larger = Math.max(a, b);
    const smaller = Math.min(a, b);
    return {
      question: `What is ${larger} - ${smaller}?`,
      answer: String(larger - smaller),
      explanation: `${larger} - ${smaller} = ${larger - smaller}`
    };
  }
}

function generateMultiplicationDivision(difficulty: number): ProblemTemplate {
  const max = difficulty * 6;
  const a = random(2, max);
  const b = random(2, max);
  const isMultiplication = Math.random() > 0.5;

  if (isMultiplication) {
    return {
      question: `What is ${a} × ${b}?`,
      answer: String(a * b),
      explanation: `${a} × ${b} = ${a * b}`
    };
  } else {
    const product = a * b;
    return {
      question: `What is ${product} ÷ ${a}?`,
      answer: String(b),
      explanation: `${product} ÷ ${a} = ${b}`
    };
  }
}

function generateFractions(difficulty: number): ProblemTemplate {
  const numerator = random(1, difficulty * 3);
  const denominator = random(2, difficulty * 4);
  const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
  const commonDivisor = gcd(numerator, denominator);
  const simplified = `${numerator / commonDivisor}/${denominator / commonDivisor}`;

  return {
    question: `Simplify the fraction ${numerator}/${denominator}`,
    answer: simplified,
    explanation: `Divide both numerator and denominator by their GCD (${commonDivisor}): ${simplified}`
  };
}

function generateShapesGeometry(difficulty: number): ProblemTemplate {
  const shapes = ['rectangle', 'triangle', 'circle'];
  const shape = shapes[random(0, shapes.length - 1)];

  if (shape === 'rectangle') {
    const length = random(2, difficulty * 5);
    const width = random(2, difficulty * 5);
    const area = length * width;
    return {
      question: `What is the area of a rectangle with length ${length} and width ${width}?`,
      answer: String(area),
      explanation: `Area = length × width = ${length} × ${width} = ${area}`
    };
  } else if (shape === 'triangle') {
    const base = random(2, difficulty * 5);
    const height = random(2, difficulty * 5);
    const area = (base * height) / 2;
    return {
      question: `What is the area of a triangle with base ${base} and height ${height}?`,
      answer: String(area),
      explanation: `Area = (base × height) / 2 = (${base} × ${height}) / 2 = ${area}`
    };
  } else {
    const radius = random(1, difficulty * 4);
    const area = Math.round(Math.PI * radius * radius * 100) / 100;
    return {
      question: `What is the area of a circle with radius ${radius}? (Round to 2 decimal places)`,
      answer: String(area),
      explanation: `Area = π × r² = π × ${radius}² ≈ ${area}`
    };
  }
}

function generateAlgebra(difficulty: number): ProblemTemplate {
  const a = random(2, difficulty * 5);
  const b = random(1, difficulty * 10);
  const x = random(1, difficulty * 5);
  const result = a * x + b;

  return {
    question: `Solve for x: ${a}x + ${b} = ${result}`,
    answer: String(x),
    explanation: `${a}x = ${result} - ${b} = ${result - b}, so x = ${result - b}/${a} = ${x}`
  };
}

function generateGeometry(difficulty: number): ProblemTemplate {
  const angle1 = random(20, 80);
  const angle2 = 180 - angle1;

  return {
    question: `Two angles are supplementary. If one angle is ${angle1}°, what is the other angle?`,
    answer: String(angle2),
    explanation: `Supplementary angles add up to 180°. Therefore: 180° - ${angle1}° = ${angle2}°`
  };
}

function generateTrigonometry(difficulty: number): ProblemTemplate {
  const angles = [0, 30, 45, 60, 90];
  const angle = angles[random(0, angles.length - 1)];
  const functions = ['sin', 'cos', 'tan'];
  const func = functions[random(0, 2)];

  const values: Record<string, Record<number, string>> = {
    sin: { 0: '0', 30: '0.5', 45: '0.707', 60: '0.866', 90: '1' },
    cos: { 0: '1', 30: '0.866', 45: '0.707', 60: '0.5', 90: '0' },
    tan: { 0: '0', 30: '0.577', 45: '1', 60: '1.732', 90: 'undefined' }
  };

  return {
    question: `What is ${func}(${angle}°)? (Round to 3 decimal places if needed)`,
    answer: values[func][angle],
    explanation: `${func}(${angle}°) = ${values[func][angle]}`
  };
}

function generateStatistics(difficulty: number): ProblemTemplate {
  const count = 5;
  const numbers = Array.from({ length: count }, () => random(1, difficulty * 10));
  const sum = numbers.reduce((a, b) => a + b, 0);
  const mean = Math.round((sum / count) * 10) / 10;

  return {
    question: `Find the mean of: ${numbers.join(', ')}`,
    answer: String(mean),
    explanation: `Sum = ${sum}, Count = ${count}, Mean = ${sum}/${count} = ${mean}`
  };
}

function generateCalculus(difficulty: number): ProblemTemplate {
  const coefficient = random(1, difficulty * 3);
  const power = random(2, difficulty + 1);
  const newPower = power - 1;
  const newCoeff = coefficient * power;

  return {
    question: `Find the derivative of ${coefficient}x^${power}`,
    answer: `${newCoeff}x^${newPower}`,
    explanation: `Using the power rule: d/dx(${coefficient}x^${power}) = ${coefficient} × ${power}x^${newPower} = ${newCoeff}x^${newPower}`
  };
}

function generateLinearAlgebra(difficulty: number): ProblemTemplate {
  const a = random(1, difficulty * 3);
  const b = random(1, difficulty * 3);
  const c = random(1, difficulty * 3);
  const d = random(1, difficulty * 3);
  const det = a * d - b * c;

  return {
    question: `Find the determinant of the 2×2 matrix: [[${a}, ${b}], [${c}, ${d}]]`,
    answer: String(det),
    explanation: `Determinant = (${a} × ${d}) - (${b} × ${c}) = ${a * d} - ${b * c} = ${det}`
  };
}

function generateDifferentialEquations(difficulty: number): ProblemTemplate {
  const k = random(1, difficulty * 2);

  return {
    question: `What is the general solution to dy/dx = ${k}y?`,
    answer: `y = Ce^(${k}x)`,
    explanation: `This is a separable equation. The solution is y = Ce^(${k}x), where C is a constant.`
  };
}

function generateAdvancedStatistics(difficulty: number): ProblemTemplate {
  const n = random(20, 50);
  const mean = random(50, 100);
  const std = random(5, 15);
  const se = Math.round((std / Math.sqrt(n)) * 100) / 100;

  return {
    question: `Given a sample size of ${n} with standard deviation ${std}, what is the standard error? (Round to 2 decimals)`,
    answer: String(se),
    explanation: `Standard Error = σ/√n = ${std}/√${n} = ${se}`
  };
}

function generateRealAnalysis(difficulty: number): ProblemTemplate {
  const sequences = [
    { seq: '1/n', limit: '0', exp: 'As n approaches infinity, 1/n approaches 0' },
    { seq: 'n/(n+1)', limit: '1', exp: 'Divide numerator and denominator by n: 1/(1+1/n) → 1 as n → ∞' },
    { seq: '(-1)^n/n', limit: '0', exp: 'The sequence oscillates but |(-1)^n/n| = 1/n → 0' }
  ];
  const selected = sequences[random(0, sequences.length - 1)];

  return {
    question: `Find the limit as n → ∞ of the sequence: ${selected.seq}`,
    answer: selected.limit,
    explanation: selected.exp
  };
}

function generateAbstractAlgebra(difficulty: number): ProblemTemplate {
  const n = random(2, difficulty + 2);
  const order = n;

  return {
    question: `What is the order of the cyclic group Z${n}?`,
    answer: String(order),
    explanation: `The cyclic group Z${n} has exactly ${order} elements: {0, 1, 2, ..., ${n - 1}}`
  };
}

function generateComplexAnalysis(difficulty: number): ProblemTemplate {
  const a = random(1, difficulty * 3);
  const b = random(1, difficulty * 3);
  const conjugate = `${a} - ${b}i`;

  return {
    question: `What is the complex conjugate of ${a} + ${b}i?`,
    answer: conjugate,
    explanation: `The complex conjugate of a + bi is a - bi, so the answer is ${conjugate}`
  };
}

function generateTopology(difficulty: number): ProblemTemplate {
  const questions = [
    { q: 'Is the real line R with the standard topology connected?', a: 'Yes', exp: 'R cannot be written as the union of two disjoint non-empty open sets' },
    { q: 'Is the set {0, 1} with the discrete topology compact?', a: 'Yes', exp: 'Every finite set with the discrete topology is compact' },
    { q: 'Is the open interval (0, 1) compact in R?', a: 'No', exp: 'The open interval (0, 1) is not closed and bounded in the usual topology, so not compact' }
  ];
  const selected = questions[random(0, questions.length - 1)];

  return {
    question: selected.q,
    answer: selected.a,
    explanation: selected.exp
  };
}
