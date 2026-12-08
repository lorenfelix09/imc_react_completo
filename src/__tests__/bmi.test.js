
import { describe, it, expect } from 'vitest';
import { calculateBmi, category } from '../bmi';

describe('Cálculo de IMC', () => {
  it('calcula corretamente o IMC', () => {
    expect(calculateBmi('72', '1.75')).toEqual({
      bmi: 23.51,
      category: 'Peso adequado'
    });
  });

  it('aceita vírgula como separador decimal', () => {
    expect(calculateBmi('72,5', '1,75').bmi).toBe(23.67);
  });

  it('rejeita peso inválido', () => {
    expect(calculateBmi('0', '1.75')).toBeNull();
  });

  it('rejeita altura inválida', () => {
    expect(calculateBmi('72', '0.3')).toBeNull();
  });

  it('classifica abaixo do peso', () => {
    expect(category(17)).toBe('Abaixo do peso');
  });

  it('classifica peso adequado', () => {
    expect(category(22)).toBe('Peso adequado');
  });

  it('classifica sobrepeso', () => {
    expect(category(27)).toBe('Sobrepeso');
  });

  it('classifica obesidade grau I', () => {
    expect(category(32)).toBe('Obesidade grau I');
  });

  it('classifica obesidade grau II', () => {
    expect(category(37)).toBe('Obesidade grau II');
  });

  it('classifica obesidade grau III', () => {
    expect(category(42)).toBe('Obesidade grau III');
  });
});
