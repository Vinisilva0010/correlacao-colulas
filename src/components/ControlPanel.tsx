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
    <aside className="w-96 bg-card p-6 h-full border-r shrink-0">
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold mb-6 text-foreground">
            Passo 1: Selecione as Variáveis
          </h3>
          <div className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="var1">Variável 1 (Eixo X)</Label>
              <Select
                value={selectedVar1 ?? undefined}
                onValueChange={onVar1Change}
              >
                <SelectTrigger id="var1">
                  <SelectValue placeholder="Selecione uma variável" />
                </SelectTrigger>
                <SelectContent>
                  {numericColumns.map((col) => (
                    <SelectItem key={col} value={col}>
                      {col}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="var2">Variável 2 (Eixo Y)</Label>
              <Select
                value={selectedVar2 ?? undefined}
                onValueChange={onVar2Change}
              >
                <SelectTrigger id="var2">
                  <SelectValue placeholder="Selecione uma variável" />
                </SelectTrigger>
                <SelectContent>
                  {numericColumns.map((col) => (
                    <SelectItem key={col} value={col}>
                      {col}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold mb-4 text-foreground">
            Passo 2: Analisar Correlação
          </h3>
          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm"
            onClick={onCalculate}
            disabled={!selectedVar1 || !selectedVar2}
          >
            Calcular Correlação
          </Button>
        </div>
      </div>
    </aside>
  );
}
