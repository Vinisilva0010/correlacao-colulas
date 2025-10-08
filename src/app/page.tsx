"use client";

import { useState } from "react";
import Papa from "papaparse";
import { FileDropzone } from "@/components/FileDropzone";
import { ControlPanel } from "@/components/ControlPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

type DataRow = { [key: string]: string | number };

export default function Home() {
  const [data, setData] = useState<DataRow[] | null>(null);
  const [numericColumns, setNumericColumns] = useState<string[]>([]);
  const [selectedVar1, setSelectedVar1] = useState<string | null>(null);
  const [selectedVar2, setSelectedVar2] = useState<string | null>(null);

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
        
        // Convert numeric columns from string to number
        const processedData = parsedData.map(row => {
          const newRow = {...row};
          numericCols.forEach(col => {
            newRow[col] = Number(newRow[col]);
          });
          return newRow;
        });


        setData(processedData);
        setNumericColumns(numericCols);
        setSelectedVar1(null);
        setSelectedVar2(null);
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

  if (!data) {
    return <FileDropzone onDataLoaded={handleDataLoaded} />;
  }

  return (
    <div className="flex h-screen bg-background">
      <ControlPanel
        numericColumns={numericColumns}
        selectedVar1={selectedVar1}
        selectedVar2={selectedVar2}
        onVar1Change={setSelectedVar1}
        onVar2Change={setSelectedVar2}
        onCalculate={() => {
          /* Logic will be added in the next part */
        }}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex flex-col gap-8 max-w-7xl mx-auto">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground">
                Coeficiente de Correlação
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8">
              <p className="text-7xl font-bold text-primary">--</p>
              <p className="mt-4 text-lg text-muted-foreground font-medium">
                Aguardando cálculo
              </p>
            </CardContent>
          </Card>

          <div className="h-[60vh] border-2 border-dashed border-border rounded-xl flex items-center justify-center bg-card/50">
            <p className="text-muted-foreground text-lg">
              O Gráfico de Dispersão (Scatter Plot) aparecerá aqui.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
