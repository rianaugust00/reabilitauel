import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, AlertTriangle } from "lucide-react";

const FixadoresExternos = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Fixadores Externos</h1>
      <p className="text-muted-foreground text-lg mb-12">
        Informações completas sobre fixadores externos, cuidados e reabilitação
      </p>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            O que é um Fixador Externo?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            O fixador externo é um dispositivo ortopédico utilizado para estabilizar fraturas ósseas 
            complexas, especialmente em casos de fraturas expostas, fraturas com perda óssea significativa, 
            ou quando há necessidade de manter o alinhamento ósseo durante o processo de cicatrização.
          </p>
          <p>
            O dispositivo consiste em pinos ou fios que atravessam a pele e o osso, conectados a uma 
            estrutura externa de barras metálicas. Isso permite a estabilização da fratura mantendo o 
            acesso à ferida para tratamento de tecidos moles.
          </p>
        </CardContent>
      </Card>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Tipos de Fixadores Externos</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fixador Uniplanar</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">
                Composto por pinos conectados a uma única barra externa paralela ao osso. 
                É o tipo mais simples e comumente usado.
              </p>
              <div className="bg-muted p-3 rounded">
                <p className="text-xs font-medium">Indicações:</p>
                <ul className="text-xs mt-2 space-y-1">
                  <li>• Fraturas simples de tíbia e fêmur</li>
                  <li>• Estabilização temporária</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fixador Biplanar</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">
                Utiliza barras em dois planos diferentes, proporcionando maior estabilidade 
                em múltiplos eixos.
              </p>
              <div className="bg-muted p-3 rounded">
                <p className="text-xs font-medium">Indicações:</p>
                <ul className="text-xs mt-2 space-y-1">
                  <li>• Fraturas complexas</li>
                  <li>• Necessidade de maior estabilidade</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fixador Circular (Ilizarov)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">
                Sistema complexo com anéis circulares conectados por fios tensionados. 
                Permite correções graduais e alongamento ósseo.
              </p>
              <div className="bg-muted p-3 rounded">
                <p className="text-xs font-medium">Indicações:</p>
                <ul className="text-xs mt-2 space-y-1">
                  <li>• Correção de deformidades</li>
                  <li>• Alongamento ósseo</li>
                  <li>• Fraturas periarticulares</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Cuidados com o Fixador Externo</h2>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Higiene e Limpeza</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">1.</span>
                  <div>
                    <strong>Limpeza diária dos pinos:</strong>
                    <p className="text-muted-foreground mt-1">
                      Use solução salina ou antisséptico prescrito, limpe ao redor de cada pino 
                      com gaze estéril, movendo de dentro para fora.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">2.</span>
                  <div>
                    <strong>Mantenha a região seca:</strong>
                    <p className="text-muted-foreground mt-1">
                      Evite molhar o fixador durante o banho. Use proteção plástica se necessário.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">3.</span>
                  <div>
                    <strong>Inspeção diária:</strong>
                    <p className="text-muted-foreground mt-1">
                      Observe diariamente os pontos de inserção dos pinos em busca de sinais de infecção.
                    </p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Sinais de Alerta - Procure atendimento médico se observar:</strong>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Vermelhidão intensa ou calor ao redor dos pinos</li>
                <li>• Secreção purulenta (pus) ou com mau cheiro</li>
                <li>• Febre acima de 38°C</li>
                <li>• Dor intensa que piora progressivamente</li>
                <li>• Afrouxamento dos pinos ou barras</li>
                <li>• Edema excessivo ou mudança de coloração do membro</li>
              </ul>
            </AlertDescription>
          </Alert>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Mobilidade e Marcha com Fixador</h2>
        
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Fase Inicial (0-4 semanas)</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Repouso relativo e elevação do membro para controle de edema</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Exercícios isométricos para manter a força muscular</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Mobilização das articulações adjacentes (tornozelo e joelho/quadril)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Início da descarga de peso conforme orientação médica (geralmente toque de dedos)</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Fase de Consolidação (4-12 semanas)</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Progressão gradual da descarga de peso (10%, 25%, 50%)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Treino de marcha com muletas ou andador</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Exercícios de fortalecimento progressivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Trabalho de propriocepção e equilíbrio</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Dicas para Caminhar com Fixador</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Use roupas largas que não fiquem presas no fixador</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Proteja o fixador com uma toalha ou tecido durante a noite</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Tenha cuidado em ambientes apertados e com móveis</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Siga sempre a orientação do fisioterapeuta sobre a quantidade de peso permitida</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Exercícios Indicados</h2>
        
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Os exercícios específicos devem ser prescritos e supervisionados por seu fisioterapeuta. 
            A progressão deve ser individualizada de acordo com o tipo de fratura, estágio de consolidação 
            e tolerância do paciente.
          </AlertDescription>
        </Alert>

        <div className="mt-6 p-6 bg-muted rounded-lg">
          <p className="text-sm">
            Para ver exercícios específicos para fixadores externos de fêmur e tíbia, 
            visite a página de <a href="/exercicios" className="text-primary font-medium hover:underline">Exercícios</a>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default FixadoresExternos;
