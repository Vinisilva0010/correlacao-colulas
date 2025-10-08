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

export function ControlPanel() {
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
              <Select>
                <SelectTrigger id="var1">
                  <SelectValue placeholder="Selecione uma variável" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custo_marketing">custo_marketing</SelectItem>
                  <SelectItem value="numero_de_visitantes">
                    numero_de_visitantes
                  </SelectItem>
                  <SelectItem value="taxa_de_conversao">
                    taxa_de_conversao
                  </SelectItem>
                  <SelectItem value="receita_mensal">receita_mensal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="var2">Variável 2 (Eixo Y)</Label>
              <Select>
                <SelectTrigger id="var2">
                  <SelectValue placeholder="Selecione uma variável" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custo_marketing">custo_marketing</SelectItem>
                  <SelectItem value="numero_de_visitantes">
                    numero_de_visitantes
                  </SelectItem>
                  <SelectItem value="taxa_de_conversao">
                    taxa_de_conversao
                  </SelectItem>
                  <SelectItem value="receita_mensal">receita_mensal</SelectItem>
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
          >
            Calcular Correlação
          </Button>
        </div>
      </div>
    </aside>
  );
}
