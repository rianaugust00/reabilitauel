import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, AlertCircle, Activity, Heart } from "lucide-react";

const ATQAmputacoes = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Artroplastia Total de Quadril e Amputações</h1>
      <p className="text-muted-foreground text-lg mb-12">
        Informações essenciais sobre ATQ e orientações sobre amputações
      </p>

      <Tabs defaultValue="atq" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="atq" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Artroplastia Total de Quadril
          </TabsTrigger>
          <TabsTrigger value="amputacao" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            Amputação
          </TabsTrigger>
        </TabsList>

        {/* ATQ Tab */}
        <TabsContent value="atq">
          <section>
            <h2 className="text-3xl font-semibold mb-6">Artroplastia Total de Quadril (ATQ)</h2>
            
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>O que é a Artroplastia Total de Quadril?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  A Artroplastia Total de Quadril (ATQ) é um procedimento cirúrgico onde a articulação 
                  do quadril danificada é substituída por uma prótese artificial. É indicada principalmente 
                  para casos de artrose severa, fraturas do colo femoral em idosos, necrose avascular da 
                  cabeça do fêmur e artrite reumatoide.
                </p>
                <p>
                  A cirurgia visa aliviar a dor, restaurar a mobilidade e melhorar significativamente 
                  a qualidade de vida do paciente.
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    O que PODE fazer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Caminhar com auxílio (muletas/andador) conforme orientação</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Exercícios de fortalecimento orientados pelo fisioterapeuta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Usar travesseiro entre as pernas ao dormir de lado</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Sentar em cadeiras altas com apoio de braços</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Movimentos dentro da amplitude segura</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-600" />
                    O que NÃO PODE fazer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Cruzar as pernas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Flexão do quadril maior que 90°</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Rotação interna excessiva do quadril</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Sentar em cadeiras muito baixas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Atividades de alto impacto sem liberação médica</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recuperação e Fisioterapia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Fase Inicial (0-6 semanas)</h4>
                  <p className="text-sm">
                    Foco em exercícios isométricos, amplitude de movimento passiva e ativa-assistida, 
                    treino de marcha com auxílio e controle de edema.
                  </p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Fase Intermediária (6-12 semanas)</h4>
                  <p className="text-sm">
                    Progressão para exercícios de fortalecimento ativo, melhora da propriocepção, 
                    treino de marcha sem auxílio e atividades funcionais.
                  </p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Fase Avançada (3-6 meses)</h4>
                  <p className="text-sm">
                    Fortalecimento muscular progressivo, retorno às atividades de vida diária, 
                    exercícios de equilíbrio avançados e condicionamento físico geral.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        {/* Amputação Tab */}
        <TabsContent value="amputacao">
          <section>
            <h2 className="text-3xl font-semibold mb-6">Amputação</h2>

            {/* Generalidades */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Como ocorre a cirurgia?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  A amputação é a remoção cirúrgica de parte ou de todo um membro (braço, perna, pé, etc.) 
                  quando há risco à vida ou à funcionalidade do membro.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Durante o procedimento, o cirurgião:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Remove tecidos danificados ou infeccionados</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Modela o coto (parte que resta do membro) para facilitar o uso da prótese</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Fecha a ferida com sutura e, em alguns casos, deixa drenos para evitar acúmulo de líquidos</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>O que leva à Amputação de membros</CardTitle>
              </CardHeader>
              <CardContent>
                <h4 className="font-semibold mb-3">Principais causas:</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Complicações vasculares (ex: diabetes, aterosclerose)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Traumas graves (acidentes de trânsito, trabalho)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Infecções que não respondem ao tratamento</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Tumores ósseos ou de partes moles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Malformações congênitas (mais raras)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    O que PODE fazer no PO
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Seguir rigorosamente as orientações médicas e fisioterapêuticas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Manter o coto limpo e seco</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Fazer exercícios orientados para manter a força e evitar rigidez</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">✓</span>
                      <span>Usar a faixa elástica (bandagem) se indicada, para modelar o coto</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-600" />
                    O que NÃO PODE fazer no PO
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Deixar o curativo úmido</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Ficar muito tempo na mesma posição</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Esfregar o coto</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">✗</span>
                      <span>Forçar o membro operado antes da liberação médica</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Cuidados com a Prótese</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Fazer a higiene diária da prótese e do coto</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Evitar uso prolongado se houver vermelhidão, bolhas ou dor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Retirar periodicamente para arejar a pele</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Manter acompanhamento com fisioterapeuta e protesista para ajustes</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Como caminhar após amputação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>O treino de marcha é feito com fisioterapeuta.</p>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold mb-2">Etapa 1: Preparação</h4>
                    <p className="text-sm">Equilíbrio e fortalecimento do tronco e membro remanescente</p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-2">Etapa 2: Treino Inicial</h4>
                    <p className="text-sm">Treino com barras paralelas</p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-2">Etapa 3: Progressão</h4>
                    <p className="text-sm">Marcha com prótese e uso de muletas ou andador</p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-2">Etapa 4: Independência</h4>
                    <p className="text-sm">Adaptação progressiva até caminhar com segurança e independência</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Separator className="my-8" />

            {/* Dor Fantasma Section */}
            <h2 className="text-3xl font-semibold mb-6">Dor Fantasma</h2>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  O que é?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  É a sensação de dor ou presença em uma parte do corpo que foi amputada. 
                  O paciente sente como se o membro ainda estivesse ali.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Como e por que ocorre?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  O cérebro e a medula espinhal mantêm a "memória" do membro e continuam enviando 
                  sinais nervosos. Esses sinais são interpretados como dor — mesmo sem o membro físico.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Pode ser influenciada por:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Inflamação nos nervos do coto</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Alterações no sistema nervoso central</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Fatores emocionais (ansiedade, estresse)</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Como tratar ou reduzir a dor</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Medicações:</strong> Analgésicos, anticonvulsivantes, antidepressivos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Terapia física:</strong> Massagem, calor local, alongamentos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Terapia do espelho:</strong> "Engana" o cérebro mostrando o membro intacto</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Terapias psicológicas:</strong> Relaxamento, manejo da dor crônica</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Existe equipamentos para tratar?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>Sim, existem diversos equipamentos e tecnologias que podem auxiliar no tratamento:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>TENS (Estimulação Elétrica Transcutânea):</strong> Dispositivo que emite impulsos elétricos para alívio da dor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Espelho terapêutico:</strong> Utilizado na terapia do espelho</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span><strong>Realidade virtual:</strong> Programas específicos para simulação e tratamento da dor fantasma</span>
                  </li>
                </ul>
                <div className="bg-accent/30 p-4 rounded-lg mt-4">
                  <p className="text-sm">
                    <strong>Importante:</strong> O tratamento da dor fantasma é multidisciplinar e cada caso 
                    deve ser avaliado individualmente para determinar a melhor abordagem terapêutica.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ATQAmputacoes;
