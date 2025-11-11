import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, Activity } from "lucide-react";

const Condutas = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Conduta para Cada Lesão</h1>
      <p className="text-muted-foreground text-lg mb-12">
        Protocolos de tratamento fisioterapêutico para diferentes tipos de lesões ortopédicas
      </p>

      <Tabs defaultValue="tibia" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="tibia">Fratura de Tíbia</TabsTrigger>
          <TabsTrigger value="femur">Fratura de Fêmur</TabsTrigger>
          <TabsTrigger value="atq">ATQ</TabsTrigger>
          <TabsTrigger value="amputacao">Amputação</TabsTrigger>
        </TabsList>

        {/* Fratura de Tíbia */}
        <TabsContent value="tibia" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Conduta para Fratura de Tíbia</CardTitle>
              <CardDescription>
                Protocolo de reabilitação para fraturas de tíbia tratadas com fixador externo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Descrição da Lesão</h3>
                <p className="text-sm text-muted-foreground">
                  A fratura de tíbia é uma das fraturas de ossos longos mais comuns, frequentemente 
                  resultante de traumas diretos, acidentes de trânsito ou lesões esportivas. O tratamento 
                  com fixador externo é indicado em fraturas expostas, cominutivas ou quando há 
                  comprometimento de tecidos moles.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Inicial (0-4 semanas)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Controle de dor e edema</li>
                      <li>• Prevenção de rigidez articular</li>
                      <li>• Manutenção da força muscular</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Isométricos de quadríceps:</strong> 10 repetições, 3x/dia</li>
                      <li>2. <strong>Dorsiflexão e flexão plantar ativas do tornozelo:</strong> 15 repetições, 3x/dia</li>
                      <li>3. <strong>Circundução do tornozelo:</strong> 10 círculos em cada direção, 3x/dia</li>
                      <li>4. <strong>Elevação da perna estendida (se permitido):</strong> 10 repetições, 2x/dia</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase de Consolidação (4-12 semanas)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Progressão da descarga de peso</li>
                      <li>• Fortalecimento muscular</li>
                      <li>• Treino de marcha</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Treino de marcha com muletas:</strong> Progressão de descarga conforme radiografia</li>
                      <li>2. <strong>Exercícios resistidos de tornozelo:</strong> Com faixa elástica, 15 repetições, 3x/dia</li>
                      <li>3. <strong>Alongamentos suaves da panturrilha:</strong> 30 segundos, 3 repetições</li>
                      <li>4. <strong>Mini agachamento (apoio bilateral):</strong> 10 repetições, 2x/dia</li>
                      <li>5. <strong>Propriocepção em superfície estável:</strong> 1 minuto, 3x/dia</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Final (após remoção do fixador)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Recuperação completa da amplitude de movimento</li>
                      <li>• Fortalecimento muscular progressivo</li>
                      <li>• Retorno às atividades funcionais</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Marcha sem auxílio:</strong> Progressão gradual</li>
                      <li>2. <strong>Agachamentos completos:</strong> 15 repetições, 3 séries</li>
                      <li>3. <strong>Subir e descer escadas:</strong> Treino funcional</li>
                      <li>4. <strong>Propriocepção avançada:</strong> Superfícies instáveis, olhos fechados</li>
                      <li>5. <strong>Exercícios pliométricos leves:</strong> Conforme tolerância</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <a 
                  href="/exercicios" 
                  className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                >
                  Ver vídeos dos exercícios
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fratura de Fêmur */}
        <TabsContent value="femur" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Conduta para Fratura de Fêmur</CardTitle>
              <CardDescription>
                Protocolo de reabilitação para fraturas de fêmur com fixador externo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Descrição da Lesão</h3>
                <p className="text-sm text-muted-foreground">
                  A fratura de fêmur é uma lesão grave que geralmente resulta de traumas de alta energia. 
                  O fixador externo pode ser usado como tratamento definitivo ou temporário, especialmente 
                  em pacientes politraumatizados ou com lesões de tecidos moles extensas.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Inicial (0-6 semanas)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Controle de edema e dor</li>
                      <li>• Prevenção de atrofia muscular</li>
                      <li>• Mobilização precoce das articulações adjacentes</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Isométricos de quadríceps:</strong> 10 segundos, 10 repetições, 3x/dia</li>
                      <li>2. <strong>Contração de glúteos:</strong> 10 segundos, 10 repetições, 3x/dia</li>
                      <li>3. <strong>Flexão e extensão do joelho ativo-assistida:</strong> 10 repetições, 3x/dia</li>
                      <li>4. <strong>Flexão de quadril em supino:</strong> Até 45°, 10 repetições, 2x/dia</li>
                      <li>5. <strong>Elevação da perna estendida (quando liberado):</strong> 10 repetições, 2x/dia</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Intermediária (6-12 semanas)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Progressão da descarga de peso</li>
                      <li>• Fortalecimento muscular progressivo</li>
                      <li>• Treino de marcha funcional</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Treino de marcha com muletas:</strong> Progressão conforme tolerância</li>
                      <li>2. <strong>Extensão resistida de joelho:</strong> Com faixa elástica, 15 repetições, 3 séries</li>
                      <li>3. <strong>Abdução de quadril em pé:</strong> 15 repetições, 3 séries</li>
                      <li>4. <strong>Ponte glútea:</strong> 15 repetições, 3 séries</li>
                      <li>5. <strong>Semi-agachamento com apoio:</strong> 10 repetições, 2 séries</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Avançada (pós-remoção do fixador)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Recuperação da força muscular completa</li>
                      <li>• Normalização da marcha</li>
                      <li>• Retorno às atividades de vida diária</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Agachamento completo:</strong> 15 repetições, 3 séries</li>
                      <li>2. <strong>Leg press:</strong> Carga progressiva</li>
                      <li>3. <strong>Subir e descer step:</strong> 15 repetições, 3 séries</li>
                      <li>4. <strong>Propriocepção em prancha de equilíbrio:</strong> 2 minutos, 3 séries</li>
                      <li>5. <strong>Trote e corrida leve:</strong> Conforme evolução clínica</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <a 
                  href="/exercicios" 
                  className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                >
                  Ver vídeos dos exercícios
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ATQ */}
        <TabsContent value="atq" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Conduta para Artroplastia Total de Quadril</CardTitle>
              <CardDescription>
                Protocolo de reabilitação pós-cirúrgica para ATQ
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3">Informações Gerais</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  A reabilitação após artroplastia total de quadril é fundamental para o sucesso do 
                  procedimento. O programa deve respeitar as precauções específicas para evitar 
                  luxação da prótese e promover o retorno funcional do paciente.
                </p>
                <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg">
                  <p className="font-medium text-sm mb-2 text-destructive">Precauções Importantes:</p>
                  <ul className="text-sm space-y-1">
                    <li>• Não cruzar as pernas</li>
                    <li>• Não flexionar o quadril acima de 90°</li>
                    <li>• Evitar rotação interna excessiva</li>
                    <li>• Usar travesseiro entre as pernas ao dormir de lado</li>
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Hospitalar (0-3 dias)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Controle de dor e edema</li>
                      <li>• Prevenção de trombose venosa profunda</li>
                      <li>• Início da mobilização</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Condutas:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Exercícios circulatórios:</strong> Bombeamento de tornozelo, frequente</li>
                      <li>2. <strong>Isométricos de quadríceps e glúteos:</strong> 10 repetições, a cada 2 horas</li>
                      <li>3. <strong>Transferências no leito:</strong> Com auxílio, respeitando precauções</li>
                      <li>4. <strong>Sentar à beira do leito:</strong> Progressão para posição ortostática</li>
                      <li>5. <strong>Primeiros passos com andador:</strong> Com supervisão da equipe</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Inicial em Casa (1-6 semanas)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Recuperação da amplitude de movimento segura</li>
                      <li>• Fortalecimento muscular progressivo</li>
                      <li>• Independência nas AVDs</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Flexão de quadril ativo-assistida em supino:</strong> Até 90°, 10 repetições, 3x/dia</li>
                      <li>2. <strong>Abdução de quadril em pé:</strong> Com apoio, 15 repetições, 3x/dia</li>
                      <li>3. <strong>Extensão de quadril em pé:</strong> 15 repetições, 3x/dia</li>
                      <li>4. <strong>Ponte glútea:</strong> 10 repetições, 2x/dia</li>
                      <li>5. <strong>Treino de marcha com auxílio:</strong> Progressão de muletas para bengala</li>
                      <li>6. <strong>Subir e descer escadas:</strong> Com auxílio, técnica adequada</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3">Fase Avançada (6 semanas a 6 meses)</h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-medium mb-2">Objetivos:</p>
                    <ul className="space-y-1">
                      <li>• Recuperação da força muscular</li>
                      <li>• Melhora do equilíbrio e propriocepção</li>
                      <li>• Retorno às atividades de lazer</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium mb-2">Exercícios:</p>
                    <ul className="space-y-2">
                      <li>1. <strong>Agachamento parcial:</strong> 15 repetições, 3 séries</li>
                      <li>2. <strong>Abdução resistida de quadril:</strong> Com faixa elástica, 15 repetições, 3 séries</li>
                      <li>3. <strong>Extensão de quadril resistida:</strong> 15 repetições, 3 séries</li>
                      <li>4. <strong>Apoio unipodal:</strong> 30 segundos, 3 repetições</li>
                      <li>5. <strong>Bicicleta ergométrica:</strong> 10-15 minutos, velocidade moderada</li>
                      <li>6. <strong>Caminhadas progressivas:</strong> Aumento gradual de distância</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t space-y-3">
                <a 
                  href="/exercicios" 
                  className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                >
                  Ver vídeos dos exercícios
                  <ExternalLink className="w-4 h-4" />
                </a>
                <p className="text-sm text-muted-foreground">
                  Para mais informações sobre ATQ, visite a página{" "}
                  <a href="/atq-amputacoes" className="text-primary hover:underline font-medium">
                    ATQ e Amputações
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Amputação */}
        <TabsContent value="amputacao">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-primary" />
                Protocolo de Reabilitação para Amputação
              </CardTitle>
              <CardDescription>
                Fases de recuperação após amputação de membro inferior
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-accent/30 p-4 rounded-lg">
                <p className="text-sm">
                  <strong>Importante:</strong> Uma amputação de membro inferior de rotina pode ser amplamente 
                  dividida em três fases: a fase de cicatrização de feridas, a fase de mobilização e a fase 
                  de reintegração. Lembre-se de que cada pessoa é única e os métodos e cronogramas de tratamento 
                  variam. O tempo de cura após a cirurgia varia e a duração do seu período de recuperação 
                  depende de fatores que podem incluir o motivo da amputação, o tipo de amputação, sua idade, 
                  sua saúde geral e o protocolo de reabilitação prescrito por sua equipe médica.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
                  Fase de Cicatrização
                </h3>
                <p className="text-sm mb-4">
                  Após a cirurgia de amputação, o tratamento geralmente se concentra primeiro na cicatrização 
                  de feridas e no controle da dor. O objetivo é alcançar a cura cirúrgica sem desenvolver 
                  complicações de amputação, como uma infecção secundária ou outros problemas.
                </p>
                
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <h4 className="font-semibold mb-2">Objetivos principais:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Cicatrização adequada da ferida operatória</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Controle da dor e edema</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Prevenção de complicações (infecções, contraturas)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Início da modelagem do coto com curativo rígido removível</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Dando formato ao coto (membro residual):</h4>
                  <p className="text-sm mb-2">
                    Quando o cirurgião estiver satisfeito com a cicatrização da ferida, a terapia de 
                    compressão pode começar. Um membro bem formado, uniforme e regular terá um efeito 
                    direto no ajuste bem-sucedido de uma perna protética.
                  </p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Uso de meia retrátil (bandagem elástica de compressão)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Liner de silicone pós-operatório sobre o membro residual</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Objetivo: reduzir o inchaço e promover a circulação sanguínea</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm">2</span>
                  Fase de Mobilização
                </h3>
                <p className="text-sm mb-4">
                  Assim que seu cirurgião sentir que você está pronto, ele pode recomendar exercícios 
                  especializados e/ou fisioterapia. Durante este estágio, seu membro residual provavelmente 
                  ainda está sendo modelado com terapia de compressão.
                </p>

                <div className="bg-muted p-4 rounded-lg mb-4">
                  <h4 className="font-semibold mb-2">Objetivos:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Recuperar força muscular do membro residual e do corpo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Melhorar equilíbrio e propriocepção</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Desenvolver habilidades de transferência (sentar, levantar)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Preparação para uso da prótese</span>
                    </li>
                  </ul>
                </div>

                <p className="text-sm">
                  Você pode ter alguns problemas com equilíbrio e resistência, que, embora frustrantes, 
                  são normais durante esta fase. Sua equipe de fisioterapia pode fornecer instruções para 
                  garantir sua segurança enquanto você desenvolve essas habilidades.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm">3</span>
                  Fase de Reintegração
                </h3>
                <p className="text-sm mb-4">
                  O objetivo da fase de reintegração é restaurar sua mobilidade e independência. 
                  A duração da sua reabilitação pode depender de vários fatores, incluindo, mas não se 
                  limitando à causa da amputação, o nível de amputação, sua idade, o tipo de programa de 
                  reabilitação e sua condição física.
                </p>

                <div className="bg-muted p-4 rounded-lg mb-4">
                  <h4 className="font-semibold mb-2">Objetivos:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Adaptação e uso funcional da prótese</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Treino de marcha com prótese (barras paralelas → andador → muletas → independente)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Retorno às atividades de vida diária</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Reintegração social e profissional</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-accent/30 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Equipe multidisciplinar:</h4>
                  <p className="text-sm">
                    Trabalhar com uma equipe colaborativa de especialistas pode aumentar a qualidade do 
                    seu atendimento e reduzir significativamente a duração da sua reabilitação. A equipe 
                    pode incluir: protesista, fisioterapeuta, psicólogo, terapeuta ocupacional e nutricionista.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="bg-primary/10 p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Cronograma de Recuperação
                </h4>
                <p className="text-sm">
                  Embora seja compreensível que você queira saber quanto tempo após a amputação você 
                  poderá receber uma prótese, o cronograma não é preciso. <strong>Sem quaisquer complicações 
                  de amputação, um indivíduo pode receber sua primeira prótese em aproximadamente 3 meses.</strong>
                </p>
              </div>

              <div className="pt-4 border-t">
                <a 
                  href="/atq-amputacoes" 
                  className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
                >
                  Ver mais informações sobre amputação e dor fantasma
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Condutas;
