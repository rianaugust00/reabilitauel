import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";

const ATQ = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            Artroplastia Total de Quadril
          </h1>
          <p className="text-muted-foreground text-lg">
            Informações e orientações sobre o procedimento cirúrgico
          </p>
        </div>

        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Este conteúdo tem caráter informativo e educacional. Sempre siga as orientações específicas da sua equipe médica e fisioterapêutica.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>O que é Artroplastia Total de Quadril?</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <p>
              A Artroplastia Total de Quadril (ATQ) é um procedimento cirúrgico que substitui as superfícies articulares do quadril por componentes protéticos. É realizada quando há degeneração severa da articulação, geralmente por artrose, artrite reumatoide, fraturas ou necrose avascular.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Como funciona o procedimento?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Durante a cirurgia:</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Remove-se a cabeça do fêmur e parte do acetábulo (cavidade do quadril)</li>
                <li>Implanta-se uma prótese femoral (haste metálica com cabeça artificial)</li>
                <li>Coloca-se um componente acetabular (cavidade artificial)</li>
                <li>Os componentes podem ser fixados com cimento ósseo ou por pressão (press-fit)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Principais causas para ATQ</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Osteoartrose (artrose):</strong> desgaste da cartilagem articular</li>
              <li><strong>Artrite reumatoide:</strong> doença autoimune que afeta as articulações</li>
              <li><strong>Necrose avascular:</strong> morte do tecido ósseo por falta de suprimento sanguíneo</li>
              <li><strong>Fraturas do colo do fêmur:</strong> especialmente em idosos</li>
              <li><strong>Displasia do desenvolvimento do quadril:</strong> malformação congênita</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cuidados no pós-operatório</CardTitle>
            <CardDescription>O que pode e o que não pode fazer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-green-600 mb-2">✓ Pode fazer:</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Seguir rigorosamente o protocolo de reabilitação</li>
                <li>Usar dispositivos auxiliares (muletas, andador) conforme orientação</li>
                <li>Fazer exercícios prescritos pelo fisioterapeuta</li>
                <li>Dormir de lado após liberação médica (geralmente 4-6 semanas)</li>
                <li>Retomar atividades leves gradualmente</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-red-600 mb-2">✗ Não pode fazer (primeiras 6-12 semanas):</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Cruzar as pernas:</strong> aumenta risco de luxação</li>
                <li><strong>Dobrar o quadril além de 90°:</strong> sentar em cadeiras muito baixas, agachar</li>
                <li><strong>Girar a perna para dentro excessivamente:</strong> rotação interna forçada</li>
                <li><strong>Levantar peso excessivo</strong></li>
                <li><strong>Atividades de alto impacto:</strong> corrida, saltos</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reabilitação e Fisioterapia</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <p className="text-muted-foreground">
              A fisioterapia é fundamental para o sucesso da cirurgia. O programa geralmente inclui:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-4">
              <li>Exercícios de amplitude de movimento (ADM)</li>
              <li>Fortalecimento muscular progressivo</li>
              <li>Treino de marcha e equilíbrio</li>
              <li>Exercícios funcionais para atividades diárias</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Consulte a seção de <a href="/exercicios" className="text-primary hover:underline">Exercícios</a> para ver exercícios específicos para ATQ.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tempo de recuperação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Marcos típicos de recuperação:</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>1-2 semanas:</strong> Alta hospitalar, início da fisioterapia intensiva</li>
                <li><strong>4-6 semanas:</strong> Redução progressiva de auxílios de marcha</li>
                <li><strong>3 meses:</strong> Retorno a atividades leves e dirigir (com liberação médica)</li>
                <li><strong>6-12 meses:</strong> Recuperação completa e retorno a atividades recreacionais</li>
              </ul>
            </div>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                O tempo de recuperação varia conforme idade, condição física prévia, adesão ao tratamento e presença de complicações.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ATQ;
