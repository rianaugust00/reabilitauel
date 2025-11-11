import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Exercicios = () => {
  const exerciseCategories = [
    {
      title: "Fratura de Tíbia",
      exercises: [
        {
          name: "ADM — Flexão plantar e dorsal",
          steps: "1. Sentado ou deitado, mova lentamente a ponta do pé para cima (dorsiflexão) e para baixo (flexão plantar)\n2. Repita de forma controlada, sem forçar a dor",
          benefit: "Recupera a mobilidade do tornozelo, que fica rígido após imobilização. Ativa músculos importantes da marcha (tibial anterior e panturrilha). Melhora a circulação e reduz o inchaço.",
          video: "https://drive.google.com/file/d/1Ql8FGWg1RMm3TiIBdx89SCX1QPcbXLL1/view?usp=drive_link"
        },

        {
          name: "ADM — Mobilidade em ponteiro do relógio",
          steps: "1. Sente-se confortavelmente\n2. Imagine um relógio no ar e mova o pé como se desenhasse os números 12 → 3 → 6 → 9 → 12\n3. Faça o movimento completo, suave e sem dor",
          benefit: "Trabalha todas as direções de movimento do tornozelo. Melhora coordenação e controle fino (mobilidade global). Evita rigidez e ajuda no equilíbrio.",
          video: "https://drive.google.com/file/d/15fasJoajFDaHqHCeNhLWzSTSGEDR3xYf/view?usp=drive_link"
        },

        {
          name: "Dobrar o joelho (heel slides)",
          steps: "1. Deite-se de costas, perna esticada\n2. Puxe lentamente o calcanhar em direção ao quadril, dobrando o joelho\n3. Volte à posição inicial devagar",
          benefit: "Melhora a mobilidade do joelho e ativa o quadríceps e isquiotibiais. Essencial para recuperar o padrão normal de caminhada.",
          video: "https://drive.google.com/file/d/1ARRv2U6NdjH4Z8L-Yc0BPZCmtPIJnY4c/view?usp=drive_link"
        },

        {
          name: "Empurrar o travesseiro (isometria de quadríceps)",
          steps: "1. Deite-se com um travesseiro sob o joelho\n2. Empurre o joelho contra o travesseiro, contraindo a coxa (quadríceps)\n3. Segure 5 segundos e relaxe",
          benefit: "Fortalece o quadríceps sem precisar dobrar o joelho muito. Ajuda na estabilização e na retomada da força. Melhora o controle muscular e ativa a circulação.",
          video: "https://drive.google.com/file/d/114L4yHXMnfBX1z9TZE1EQcc5ZU1VpN1z/view?usp=drive_link"
        },

        {
          name: "Elevar a perna estendida (Straight Leg Raise)",
          steps: "1. Deite-se de costas, uma perna dobrada (apoio) e a outra esticada\n2. Eleve a perna esticada até um ângulo que não sinta dor e volte devagar",
          benefit: "Fortalece o quadríceps, iliopsoas e estabilizadores do quadril. Prepara para movimentos de levantar, andar e subir escadas.",
          video: "https://drive.google.com/file/d/10jbWkiR_6AYbd6nHofkhh9SNNh2J9Gny/view?usp=drive_link"
        },
      ]
    },
    {
      title: "Artroplastia Total de Quadril (ATQ)",
      exercises: [
        {
          name: "Abdução e Adução",
          steps: "1. Deitado ou sentado, deslize a perna para o lado (abdução)\n2. Depois traga de volta (adução)\n3. Pode usar um pano no pé para facilitar",
          benefit: "Recupera a amplitude do quadril em plano frontal. Importante para marcha, equilíbrio e transferência de peso ao andar.",
          video: "https://drive.google.com/file/d/1oY5h_N4DbyAh1AZdIv-ODfxjyHPabTye/view?usp=drive_link"
        },

        // NOVO DA MARA
        {
          name: "Bombeamento de Panturrilha",
          steps: "1. Sentado ou deitado com a perna estendida (joelho relaxado).\n2. Mantendo o calcanhar apoiado (se sentado) ou a perna apoiada (se deitado), movimente o pé para cima (dorsiflexão) e para baixo (plantiflexão) — como se 'bombeasse' com o tornozelo.\n3. Amplitude confortável, sem dor; movimento controlado e rítmico.",
          benefit: "Ativa os músculos da panturrilha e melhora o retorno venoso, ajudando a reduzir inchaço e sensação de peso na perna. Também aumenta a mobilidade do tornozelo e prepara o pé para apoiar o peso ao caminhar, contribuindo para a marcha e para a prevenção de rigidez pós-repouso.",
          video: "https://drive.google.com/file/d/1YcBbW5tngM6O1rsvhNofOEXPg_RrBOgf/view?usp=drive_link"
        },

        {
          name: "Contração de Glúteo",
          steps: "1. Deitado ou sentado\n2. Aperte o glúteo (como se quisesse levantar o quadril sem tirar do chão)\n3. Segura 5 segundos → relaxar",
          benefit: "Reativa glúteo máximo após cirurgia. Essencial para ficar em pé, subir escadas, marcha e estabilidade pélvica.",
          video: "https://drive.google.com/file/d/1dfnSN9AODGZOvnf2v3V2YgsAYpdCkqFE/view?usp=drive_link"
        },
        {
          name: "Contração de Posterior de Coxa",
          steps: "1. Deitado ou sentado, dobrar o joelho levemente contra a resistência da maca\n2. Apertar o calcanhar em direção a maca\n3. Segurar 5 segundos e relaxar",
          benefit: "Ajuda no padrão de marcha (fase de propulsão). Importante para estabilidade posterior da perna.",
          video: "https://drive.google.com/file/d/10sDphfqPqJ_X6NOYDcRNwRiXs_2wjM_t/view?usp=drive_link"
        },
        {
          name: "Dobrar e Esticar o Joelho da Perna Operada",
          steps: "1. Na posição em pé dobrar e esticar o joelho da perna operada\n2. Movimento controlado e suave",
          benefit: "Mantém mobilidade articular do joelho, prevenindo rigidez. Evita atrofia muscular. Facilita a transição para exercícios de carga parcial e total. Melhora controle motor, preparando para marcha e equilíbrio.",
          video: "https://drive.google.com/file/d/1rEsZn2pDiPIRSq5auToU6kUTe7Ul3IYm/view?usp=drive_link"
        }
      ]
    },
    {
      title: "Fratura de Fêmur",
      exercises: [
        {
          name: "Deslizamento do Calcanhar (Flexão de Quadril/Joelho Assistida)",
          steps: "1. Deitado de costas com ambas as pernas esticadas\n2. Deslize lentamente o calcanhar da perna operada em direção ao seu glúteo, dobrando suavemente o joelho e o quadril\n3. Vá apenas até o ponto confortável, nunca force o movimento\n4. Deslize o calcanhar de volta à posição inicial",
          benefit: "Trabalha a flexão do quadril e do joelho, essencial para atividades como sentar e caminhar. O movimento é feito no plano da cama para reduzir a força da gravidade e controlar a estabilidade.",
          video: "https://drive.google.com/file/d/1NWtdGg3HPeGIsLqItlLz-K_4cO0M34aV/view?usp=drive_link"
        },
        {
          name: "Abdução Suave do Quadril Deslizando (Abertura Lateral)",
          steps: "1. Deitado de costas com as pernas esticadas\n2. Deslize lentamente a perna operada para fora, afastando-a da outra perna\n3. Mantenha o joelho apontado para o teto (não gire a perna)\n4. Deslize lentamente a perna de volta para a posição inicial",
          benefit: "Trabalha a capacidade de afastar a perna da linha média do corpo (abdução), importante para o equilíbrio e estabilidade lateral. Repita 8 a 12 vezes.",
          video: "https://drive.google.com/file/d/1YVXXEEOh-nBWe4_JRpyL2BorglrHIUEr/view?usp=drive_link"
        },
        {
          name: "Abdução de Quadril (Elevação Lateral)",
          steps: "1. Deitado de lado, apoiado no cotovelo. A perna operada fica por cima\n2. Mantenha a perna reta e o pé apontado para frente\n3. Levante a perna operada para o teto, sem girar o tronco ou mover o fixador bruscamente\n4. Abaixe lentamente",
          benefit: "Fortalece os estabilizadores laterais do quadril. Faça 3 séries de 10 repetições. Verifique a estabilidade do fixador e a dor antes de realizar.",
          video: "https://drive.google.com/file/d/1Zu_IfQ-yMttflHw3CNxNuzFpU7sk5RRk/view?usp=drive_link"
        },
        {
          name: "Isometria de Quadríceps (Contração da Coxa)",
          steps: "1. Deitado de costas, com a perna esticada e apoiada na cama\n2. Contraia o músculo da frente da coxa (quadríceps) como se quisesse esmagar ou empurrar o joelho contra a cama\n3. A coxa deve ficar dura. O joelho não deve dobrar\n4. Mantenha a contração por 5 a 10 segundos e relaxe",
          benefit: "Fortalece o quadríceps de forma segura, sem movimentar a articulação. Repita em 3 séries de 10 repetições.",
          video: "https://drive.google.com/file/d/13tdeZRc3lu4OwzyyVp9NmFurIZmu3e6Y/view?usp=drive_link"
        },
      ]
    },
    {
      title: "Treino de Marcha",
      exercises: [
        {
          name: "Treino de marcha",
          steps: "1. Fique em pé com apoio (barras, andador ou cadeira resistente)\n2. Ative a musculatura do core e glúteos antes de iniciar\n3. Dê passos curtos e controlados, focando em apoiar o calcanhar primeiro\n4. Depois rolar o pé e empurrar com a ponta",
          benefit: "Recupera o padrão normal de caminhada após fratura. Mantenha o peito aberto, olhando para frente (não para o chão).",
          video: "https://drive.google.com/file/d/12hFKA-cfbGxwpm8nASM7Jog8J-YH768Z/view?usp=drive_link"
        },

        {
          name: "Posicionamento correto com muleta e andador",
          steps: "1. Fique em pé com o tronco ereto e os ombros relaxados.\n2. Posicione as muletas ou o andador levemente à frente do corpo, formando um pequeno triângulo de apoio.\n3. Mantenha o peso distribuído entre os braços e a perna de apoio, evitando sobrecarregar os ombros.\n4. Ao dar o passo, mova o dispositivo e a perna lesionada juntos, depois traga a perna boa para frente, mantendo o equilíbrio.",
          benefit: "Garante segurança e estabilidade ao andar, reduzindo o risco de quedas. Ajuda a manter o alinhamento corporal adequado, evita compensações musculares e melhora a eficiência da marcha durante a recuperação.",
          video: "https://drive.google.com/file/d/1C_cKlmcvzfjkdV4lZNSIM4p5CS9_0ud1/view?usp=drive_link"
        },

        //modificado por mim

      ]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Exercícios de Reabilitação</h1>
        <p className="text-muted-foreground text-lg">
          Guias de exercícios para diferentes tipos de lesões ortopédicas.
          Sempre consulte seu fisioterapeuta antes de iniciar qualquer exercício.
        </p>
      </div>

      <div className="space-y-12">
        {exerciseCategories.map((category, catIndex) => (
          <div key={catIndex}>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl font-semibold">{category.title}</h2>
              <Badge variant="secondary" className="text-sm">
                {category.exercises.length} exercícios
              </Badge>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.exercises.map((exercise, exIndex) => (
                <Card key={exIndex} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">{exercise.name}</CardTitle>
                    <CardDescription>Passo a passo</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2 text-sm text-muted-foreground">Como fazer:</h4>
                      <p className="text-sm whitespace-pre-line">{exercise.steps}</p>
                    </div>

                    <div className="bg-accent/30 p-3 rounded-lg">
                      <h4 className="font-medium mb-2 text-sm">Por que é bom:</h4>
                      <p className="text-sm">{exercise.benefit}</p>
                    </div>

                    <a
                      href={exercise.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline text-sm font-medium"
                    >
                      Ver vídeo demonstrativo
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-muted rounded-lg">
        <h3 className="font-semibold text-lg mb-2">⚠️ Importante</h3>
        <p className="text-muted-foreground">
          Estes exercícios são orientações gerais. A intensidade, frequência e progressão devem ser
          individualizadas por seu fisioterapeuta. Em caso de dor intensa ou desconforto, interrompa
          o exercício e procure orientação profissional.
        </p>
      </div>
    </div>
  );
};

export default Exercicios;
