import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Amputacao = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            Amputação de Membros
          </h1>
          <p className="text-muted-foreground text-lg">
            Orientações sobre o procedimento, recuperação e dor fantasma
          </p>
        </div>

        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Este conteúdo tem caráter informativo e educacional. Sempre siga as orientações específicas da sua equipe médica e fisioterapêutica.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="generalidades" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="generalidades">Generalidades</TabsTrigger>
            <TabsTrigger value="dor-fantasma">Dor Fantasma</TabsTrigger>
          </TabsList>

          <TabsContent value="generalidades" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Como ocorre a cirurgia?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  A amputação é a remoção cirúrgica de parte ou de todo um membro (braço, perna, pé, etc.) quando há risco à vida ou à funcionalidade do membro.
                </p>
                <div>
                  <h3 className="font-semibold mb-2">O cirurgião:</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Remove tecidos danificados ou infeccionados</li>
                    <li>Modela o coto (parte que resta do membro) para facilitar o uso da prótese</li>
                    <li>Fecha a ferida com sutura e, em alguns casos, deixa drenos para evitar acúmulo de líquidos</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>O que leva à Amputação de membros</CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold mb-2">Principais causas:</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Complicações vasculares (ex: diabetes, aterosclerose)</li>
                  <li>Traumas graves (acidentes de trânsito, trabalho)</li>
                  <li>Infecções que não respondem ao tratamento</li>
                  <li>Tumores ósseos ou de partes moles</li>
                  <li>Malformações congênitas (mais raras)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>O que posso e não posso fazer no pós-operatório</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-green-600 mb-2">✓ Pode fazer:</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Seguir rigorosamente as orientações médicas e fisioterapêuticas</li>
                    <li>Manter o coto limpo e seco</li>
                    <li>Fazer exercícios orientados para manter a força e evitar rigidez</li>
                    <li>Usar a faixa elástica (bandagem) se indicada, para modelar o coto</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-red-600 mb-2">✗ Não pode fazer:</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Deixar o curativo úmido</li>
                    <li>Ficar muito tempo na mesma posição</li>
                    <li>Esfregar o coto</li>
                    <li>Forçar o membro operado antes da liberação médica</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cuidados com a prótese</CardTitle>
                <CardDescription>Se necessário</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Fazer a higiene diária da prótese e do coto</li>
                  <li>Evitar uso prolongado se houver vermelhidão, bolhas ou dor</li>
                  <li>Retirar periodicamente para arejar a pele</li>
                  <li>Manter acompanhamento com fisioterapeuta e protesista para ajustes</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Como caminhar após amputação</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  O treino de marcha é feito com fisioterapeuta.
                </p>
                <div>
                  <h3 className="font-semibold mb-2">Etapas:</h3>
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                    <li>Equilíbrio e fortalecimento do tronco e membro remanescente</li>
                    <li>Treino com barras paralelas</li>
                    <li>Marcha com prótese e uso de muletas ou andador</li>
                    <li>Adaptação progressiva até caminhar com segurança e independência</li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fases da Reabilitação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Cada pessoa é única e os métodos e cronogramas de tratamento variam. Sem complicações, um indivíduo pode receber sua primeira prótese em três meses.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">1. Fase de Cicatrização</h3>
                    <p className="text-muted-foreground mb-2">
                      Após a cirurgia, o foco é na cicatrização de feridas e no controle da dor.
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Uso de curativo rígido removível (reduz dor e tempo de cicatrização)</li>
                      <li>Modelagem do coto com terapia de compressão</li>
                      <li>Uso de meia retrátil ou liner de silicone pós-operatório</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">2. Fase de Mobilização</h3>
                    <p className="text-muted-foreground mb-2">
                      Início de exercícios especializados e fisioterapia.
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Trabalho de equilíbrio e resistência</li>
                      <li>Exercícios para sentar, transferir e ficar em pé</li>
                      <li>Continuação da terapia de compressão</li>
                      <li>Preparação para primeira adaptação da prótese</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">3. Fase de Reintegração</h3>
                    <p className="text-muted-foreground mb-2">
                      Restauração da mobilidade e independência.
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Trabalho com equipe multidisciplinar (protesista, fisioterapeuta, psicólogo)</li>
                      <li>Treino de marcha com prótese</li>
                      <li>Exercícios funcionais e de reintegração</li>
                      <li>Retorno progressivo às atividades diárias</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dor-fantasma" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>O que é Dor Fantasma?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  É a sensação de dor ou presença em uma parte do corpo que foi amputada. O paciente sente como se o membro ainda estivesse ali.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Como e por que ocorre?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  O cérebro e a medula espinhal mantêm a "memória" do membro e continuam enviando sinais nervosos. Esses sinais são interpretados como dor — mesmo sem o membro físico.
                </p>
                <div>
                  <h3 className="font-semibold mb-2">Pode ser influenciada por:</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Inflamação nos nervos do coto</li>
                    <li>Alterações no sistema nervoso central</li>
                    <li>Fatores emocionais (ansiedade, estresse)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Como tratar ou reduzir a dor?</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li><strong>Medicações:</strong> analgésicos, anticonvulsivantes, antidepressivos</li>
                  <li><strong>Terapia física:</strong> massagem, calor local, alongamentos</li>
                  <li><strong>Terapia do espelho:</strong> técnica que "engana" o cérebro mostrando o membro intacto</li>
                  <li><strong>Terapias psicológicas:</strong> relaxamento, manejo da dor crônica</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Existe equipamentos para tratar?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sim, existem diversos equipamentos e técnicas complementares ao tratamento farmacológico e fisioterapêutico, incluindo:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-4">
                  <li><strong>Caixa de espelho:</strong> dispositivo visual para terapia do espelho</li>
                  <li><strong>TENS (Estimulação Elétrica Nervosa Transcutânea):</strong> estimulação elétrica para alívio da dor</li>
                  <li><strong>Realidade virtual:</strong> técnicas imersivas para reprogramação cerebral</li>
                  <li><strong>Biofeedback:</strong> equipamentos que ajudam no controle da resposta à dor</li>
                </ul>
                <Alert className="mt-4">
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Consulte sempre sua equipe médica para indicação adequada do tratamento.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Amputacao;
