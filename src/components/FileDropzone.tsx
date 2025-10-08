"use client";

import React, { useState, useRef } from "react";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface FileDropzoneProps {
  onFileAccepted: (file: File) => void;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  onFileAccepted,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      if (file.type === "text/csv") {
        onFileAccepted(file);
      } else {
        toast({
          title: "Tipo de arquivo inválido",
          description: "Por favor, envie um arquivo CSV.",
          variant: "destructive",
        });
      }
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
      const file = e.dataTransfer.files[0];
      if (file.type === "text/csv") {
        onFileAccepted(file);
      } else {
        toast({
          title: "Tipo de arquivo inválido",
          description: "Por favor, envie um arquivo CSV.",
          variant: "destructive",
        });
      }
      e.dataTransfer.clearData();
    }
  };

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div
        className={`w-full max-w-2xl p-8 lg:p-12 border-2 border-dashed rounded-xl text-center transition-colors duration-300 ${
          isDragging ? "border-primary bg-primary/10" : "border-border"
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center justify-center w-24 h-24 bg-card rounded-full border">
            <UploadCloud className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            Arraste e solte seu arquivo CSV
          </h2>
          <p className="text-muted-foreground text-lg">ou</p>
          <Button onClick={openFileDialog} size="lg">Selecione o arquivo</Button>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={handleFileChange}
          />
          <p className="text-sm text-muted-foreground mt-4">
            O tamanho máximo do arquivo é 50MB.
          </p>
        </div>
      </div>
    </div>
  );
};
