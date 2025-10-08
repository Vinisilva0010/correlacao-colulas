import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Terminal } from "lucide-react";

interface ControlPanelProps {
  numericColumns: string[];
  selectedVar1: string | null;
  selectedVar2: string | null;
  onVar1Change: (value: string) => void;
  onVar2Change: (value: string) => void;
  onCalculate: () => void;
}

export function ControlPanel({
  numericColumns,
  selectedVar1,
  selectedVar2,
  onVar1Change,
  onVar2Change,
  onCalculate,
}: ControlPanelProps) {
  return (
    <aside className="w-96 bg-background p-6 h-full border-r border-primary/20 flex flex-col font-body">
      <div className="flex items-center gap-3 mb-10">
        <Terminal className="w-8 h-8 text-accent"/>
        <h1 className="text-3xl font-code text-foreground">zanvexis</h1>
      </div>
      
      <div className="space-y-8 flex-grow">
        <div>
          <h3 className="text-xl font-code mb-6 text-primary">
            [Passo 1]: Selecione as Variáveis
          </h3>
          <div className="space-y-6">
            <div className="grid gap-3">
              <Label htmlFor="var1" className="text-lg font-code">Variável 1 (Eixo X)</Label>
              <Select
                value={selectedVar1 ?? undefined}
                onValueChange={onVar1Change}
              >
                <SelectTrigger id="var1" className="font-code text-base">
                  <SelectValue placeholder="Selecione uma variável" />
                </SelectTrigger>
                <SelectContent>
                  {numericColumns.map((col) => (
                    <SelectItem key={col} value={col} className="font-code text-base">
                      {col}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="var2" className="text-lg font-code">Variável 2 (Eixo Y)</Label>
              <Select
                value={selectedVar2 ?? undefined}
                onValueChange={onVar2Change}
              >
                <SelectTrigger id="var2" className="font-code text-base">
                  <SelectValue placeholder="Selecione uma variável" />
                </SelectTrigger>
                <SelectContent>
                  {numericColumns.map((col) => (
                    <SelectItem key={col} value={col} className="font-code text-base">
                      {col}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator className="bg-primary/20"/>

        <div>
          <h3 className="text-xl font-code mb-4 text-primary">
            [Passo 2]: Analisar Correlação
          </h3>
          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/80 shadow-lg shadow-accent/20 font-code text-lg tracking-wider"
            onClick={onCalculate}
            disabled={!selectedVar1 || !selectedVar2}
          >
            &gt; CALCULAR_
          </Button>
        </div>
      </div>
    </aside>
  );
}
