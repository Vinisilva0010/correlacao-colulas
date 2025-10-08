"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, Terminal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface FileDropzoneProps {
  onDataLoaded: (file: File) => void;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  onDataLoaded,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = (file: File) => {
    if (file.type === "text/csv" || file.name.endsWith(".csv")) {
      onDataLoaded(file);
    } else {
      toast({
        title: "Tipo de arquivo inválido",
        description: "Por favor, envie um arquivo CSV.",
        variant: "destructive",
      });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      handleFile(event.target.files[0]);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  };

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4 font-body">
      <div
        className={`w-full max-w-3xl p-8 lg:p-12 border-2 border-dashed rounded-xl text-center transition-colors duration-300 ${
          isDragging ? "border-accent bg-accent/10" : "border-primary/30"
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center gap-6">
           <div className="flex items-center gap-3 mb-4">
             <Terminal className="w-10 h-10 text-accent"/>
             <h1 className="text-5xl font-code text-foreground">zanvexis</h1>
           </div>
          <div className="flex items-center justify-center w-28 h-28 bg-card rounded-full border-2 border-dashed border-primary/30">
            <UploadCloud className="w-14 h-14 text-primary" />
          </div>
          <h2 className="text-4xl font-code text-foreground">
            Arraste e solte seu arquivo .CSV
          </h2>
          <p className="text-xl font-code text-muted-foreground">ou</p>
          <Button onClick={openFileDialog} size="lg" className="font-code text-lg tracking-wider">&gt; Selecione o arquivo_</Button>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={handleFileChange}
          />
          <p className="text-sm font-code text-muted-foreground mt-4">
            Tamanho máximo do arquivo: 50MB.
          </p>
        </div>
      </div>
    </div>
  );
};
