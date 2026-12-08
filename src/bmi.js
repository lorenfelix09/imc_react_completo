
export function category(bmi) {
  return bmi < 18.5 ? 'Abaixo do peso'
    : bmi < 25 ? 'Peso adequado'
    : bmi < 30 ? 'Sobrepeso'
    : bmi < 35 ? 'Obesidade grau I'
    : bmi < 40 ? 'Obesidade grau II'
    : 'Obesidade grau III';
}

export function calculateBmi(weight, height) {
  const w = Number(String(weight).replace(',', '.'));
  const h = Number(String(height).replace(',', '.'));

  if (
    !Number.isFinite(w) ||
    !Number.isFinite(h) ||
    w <= 0 || w > 600 ||
    h < 0.5 || h > 2.7
  ) {
    return null;
  }

  const bmi = Number((w / (h * h)).toFixed(2));

  return {
    bmi,
    category: category(bmi)
  };
}
