import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
const Contato = () => {
  return <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Entre em Contato</h1>
          <p className="text-muted-foreground text-lg">
            Para mais informações, entre em contato com o Hospital Universitário da UEL
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Hospital Universitário da UEL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Endereço</h4>
                    <p className="text-sm text-muted-foreground">
                      Av. Robert Koch, 60<br />
                      Vila Operária, Londrina-PR
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Telefone</h4>
                    <p className="text-sm text-muted-foreground">
                      (43) 3371-2000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">E-mail</h4>
                    <p className="text-sm text-muted-foreground">
                      hurnp@uel.br
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              
              
            </Card>

            <Card className="bg-gradient-accent border-2">
              <CardHeader>
                <CardTitle>Sobre o Projeto</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  O Reabilita UEL é um projeto acadêmico desenvolvido por estudantes de 
                  Fisioterapia com o objetivo de democratizar o acesso à informação sobre 
                  reabilitação ortopédica.
                </p>
                <p className="text-sm text-muted-foreground">
                  Nosso conteúdo é baseado em evidências científicas e orientações de 
                  profissionais experientes, sempre com foco educacional e preventivo.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <p className="text-sm font-medium mb-2">
                  ⚠️ Atenção
                </p>
                <p className="text-sm opacity-90">
                  Este site não substitui avaliação e acompanhamento profissional. 
                  Sempre consulte um fisioterapeuta ou médico para orientações 
                  individualizadas sobre seu tratamento.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>;
};
export default Contato;