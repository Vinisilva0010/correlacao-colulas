"use client";

import { useState } from "react";
import Papa from "papaparse";
import { FileDropzone } from "@/components/FileDropzone";
import { ControlPanel } from "@/components/ControlPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  calculateCorrelation,
  CorrelationResult,
} from "@/lib/statistics";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Label,
} from "recharts";

type DataRow = { [key: string]: string | number };
type ScatterDataPoint = { x: number; y: number };

export default function Home() {
  const [data, setData] = useState<DataRow[] | null>(null);
  const [numericColumns, setNumericColumns] = useState<string[]>([]);
  const [selectedVar1, setSelectedVar1] = useState<string | null>(null);
  const [selectedVar2, setSelectedVar2] = useState<string | null>(null);
  const [correlationResult, setCorrelationResult] =
    useState<CorrelationResult | null>(null);
  const [scatterData, setScatterData] = useState<ScatterDataPoint[]>([]);

  const { toast } = useToast();

  const handleDataLoaded = (file: File) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedData = results.data as DataRow[];
        if (parsedData.length === 0) {
          toast({
            title: "Arquivo Vazio ou Inválido",
            description: "O arquivo CSV parece estar vazio ou mal formatado.",
            variant: "destructive",
          });
          return;
        }

        const headers = Object.keys(parsedData[0]);
        const numericCols = headers.filter((header) =>
          parsedData.every(
            (row) => !isNaN(Number(row[header])) && row[header] !== ""
          )
        );

        if (numericCols.length < 2) {
          toast({
            title: "Dados Insuficientes",
            description:
              "O arquivo CSV precisa de pelo menos duas colunas numéricas para a análise de correlação.",
            variant: "destructive",
          });
          return;
        }

        const processedData = parsedData.map((row) => {
          const newRow = { ...row };
          numericCols.forEach((col) => {
            newRow[col] = Number(newRow[col]);
          });
          return newRow;
        });

        setData(processedData);
        setNumericColumns(numericCols);
        setSelectedVar1(null);
        setSelectedVar2(null);
        setCorrelationResult(null);
        setScatterData([]);
      },
      error: (error) => {
        toast({
          title: "Erro ao Analisar o Arquivo",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const handleCalculate = () => {
    if (!data || !selectedVar1 || !selectedVar2) return;

    const var1Data = data.map((row) => row[selectedVar1]);
    const var2Data = data.map((row) => row[selectedVar2]);

    const result = calculateCorrelation(var1Data, var2Data);
    setCorrelationResult(result);
    
    if (result) {
        const newScatterData = data.map(row => ({
            x: Number(row[selectedVar1]),
            y: Number(row[selectedVar2])
        }));
        setScatterData(newScatterData);
    } else {
        setScatterData([]);
         toast({
            title: "Erro no Cálculo",
            description: "Não foi possível calcular a correlação. Verifique se as colunas contêm dados numéricos válidos.",
            variant: "destructive",
          });
    }
  };

  if (!data) {
    return <FileDropzone onDataLoaded={handleDataLoaded} />;
  }

  return (
    <div className="flex h-screen bg-background font-body">
      <ControlPanel
        numericColumns={numericColumns}
        selectedVar1={selectedVar1}
        selectedVar2={selectedVar2}
        onVar1Change={setSelectedVar1}
        onVar2Change={setSelectedVar2}
        onCalculate={handleCalculate}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex flex-col gap-8 max-w-7xl mx-auto">
          <Card className="shadow-lg border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-code text-primary">
                Coeficiente de Correlação de Pearson (r)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8">
              {correlationResult ? (
                <>
                  <p className="text-8xl font-code text-accent">
                    {correlationResult.coefficient.toFixed(4)}
                  </p>
                  <p className="mt-4 text-2xl text-muted-foreground font-code">
                    {correlationResult.interpretation}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-8xl font-code text-primary/50">--</p>
                  <p className="mt-4 text-2xl text-muted-foreground font-code">
                    Aguardando cálculo...
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <div className="h-[60vh] bg-card/50 p-4 rounded-xl border-2 border-dashed border-primary/20">
            {scatterData.length > 0 && selectedVar1 && selectedVar2 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 30, bottom: 50, left: 50 }}>
                        <CartesianGrid strokeDasharray="1 1" stroke="hsl(var(--primary) / 0.1)" />
                        <XAxis type="number" dataKey="x" name={selectedVar1} domain={['dataMin', 'dataMax']} tick={{ fill: 'hsl(var(--foreground))', fontFamily: 'VT323' }} tickLine={{ stroke: 'hsl(var(--primary))' }} axisLine={{ stroke: 'hsl(var(--primary))' }}>
                             <Label value={selectedVar1} offset={-35} position="insideBottom" fill="hsl(var(--foreground))" className="font-code text-lg" />
                        </XAxis>
                        <YAxis type="number" dataKey="y" name={selectedVar2} domain={['dataMin', 'dataMax']} tick={{ fill: 'hsl(var(--foreground))', fontFamily: 'VT323' }} tickLine={{ stroke: 'hsl(var(--primary))' }} axisLine={{ stroke: 'hsl(var(--primary))' }}>
                            <Label value={selectedVar2} angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} fill="hsl(var(--foreground))" className="font-code text-lg" />
                        </YAxis>
                        <Tooltip cursor={{ strokeDasharray: '3 3', stroke: 'hsl(var(--accent))' }} contentStyle={{ backgroundColor: 'hsl(var(--background) / 0.9)', border: '1px solid hsl(var(--border))', fontFamily: 'VT323', color: 'hsl(var(--foreground))' }} />
                        <Scatter name="Pontos" data={scatterData} fill="hsl(var(--accent))" />
                    </ScatterChart>
                </ResponsiveContainer>
            ) : (
                 <div className="h-full w-full flex items-center justify-center">
                    <p className="text-muted-foreground text-2xl font-code">
                      O Gráfico de Dispersão aparecerá aqui.
                    </p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
