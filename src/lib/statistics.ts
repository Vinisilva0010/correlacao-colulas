import { sampleCorrelation } from "simple-statistics";

export type CorrelationResult = {
  coefficient: number;
  interpretation: string;
};

export function calculateCorrelation(
  data: (string | number)[],
  data2: (string | number)[]
): CorrelationResult | null {
  const numericData1 = data.map(Number);
  const numericData2 = data2.map(Number);
  
  if (numericData1.length < 2 || numericData2.length < 2) {
    return null;
  }

  const coefficient = sampleCorrelation(numericData1, numericData2);
  
  if (isNaN(coefficient)) {
      return null;
  }

  return {
    coefficient,
    interpretation: getCorrelationInterpretation(coefficient),
  };
}

export function getCorrelationInterpretation(r: number): string {
  const absR = Math.abs(r);
  if (absR >= 0.9) return "Correlação Muito Forte";
  if (absR >= 0.7) return "Correlação Forte";
  if (absR >= 0.5) return "Correlação Moderada";
  if (absR >= 0.3) return "Correlação Fraca";
  return "Correlação Desprezível";
}
