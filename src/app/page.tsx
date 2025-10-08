"use client";

import { useState } from "react";
import { FileDropzone } from "@/components/FileDropzone";
import { ControlPanel } from "@/components/ControlPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);

  const handleFileAccepted = (acceptedFile: File) => {
    // Here you would typically process the CSV file.
    // For this static version, we just set the file to trigger the UI change.
    setFile(acceptedFile);
  };

  if (!file) {
    return <FileDropzone onFileAccepted={handleFileAccepted} />;
  }

  return (
    <div className="flex h-screen bg-background">
      <ControlPanel />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex flex-col gap-8 max-w-7xl mx-auto">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground">
                Coeficiente de Correlação
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-8">
              <p className="text-7xl font-bold text-primary">+0.85</p>
              <p className="mt-4 text-lg text-muted-foreground font-medium">
                Correlação Positiva Forte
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
