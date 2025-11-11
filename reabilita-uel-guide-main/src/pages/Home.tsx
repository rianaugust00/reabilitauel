import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Video, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/fisiofotoinicio.jpg";
const Home = () => {
  const features = [{
    icon: BookOpen,
    title: "Informações Confiáveis",
    description: "Conteúdo validado por estudantes e profissionais de fisioterapia da UEL"
  }, {
    icon: Video,
    title: "Vídeos Explicativos",
    description: "Guias visuais passo a passo para exercícios de reabilitação"
  }, {
    icon: MessageCircle,
    title: "Suporte Educacional",
    description: "Material de apoio para pacientes em processo de recuperação ortopédica"
  }];
  return <div className="min-h-screen">
    {/* Hero Section */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-95" />
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-primary-foreground space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Bem-vindo ao Reabilita UEL
            </h1>
            <p className="text-lg md:text-xl opacity-90 leading-relaxed">
              Um projeto criado por alunos de Fisioterapia da Universidade Estadual de Londrina.
              Nosso objetivo é promover educação em saúde e orientar pacientes em reabilitação
              ortopédica, com informações seguras, vídeos explicativos e guias de exercícios.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" variant="secondary" className="shadow-lg">
                <Link to="/exercicios">
                  Ver Exercícios <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20">
                <Link to="/contato">
                  Entre em Contato
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-accent rounded-2xl transform rotate-3" />
            <img src={heroImage} alt="Fisioterapia e Reabilitação" className="relative rounded-2xl shadow-lg w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>

    {/* Features Section */}
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Por que usar o Reabilita UEL?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Oferecemos recursos educacionais de qualidade para auxiliar no processo de reabilitação
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return <Card key={index} className="border-2 hover:border-primary transition-colors duration-300 hover:shadow-md">
            <CardContent className="pt-6">
              <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>;
        })}
      </div>

      <div className="text-center mt-12">
        <div className="text-center mt-12">
          <p className="text-lg mb-4 text-muted-foreground font-semibold">
            Conheça mais sobre o projeto assistindo abaixo:
          </p>

          <div className="relative flex justify-center">
            <iframe
              className="rounded-2xl shadow-lg border border-muted w-full max-w-3xl aspect-video"
              src="https://www.youtube.com/embed/T29U-3nK8vA"
              title="Apresentação do Projeto"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>

      </div>

    </section>

    {/* CTA Section */}
    <section className="bg-gradient-accent py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Comece sua jornada de recuperação
        </h2>
        <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
          Explore nossos guias de exercícios e informações sobre diferentes tipos de lesões e tratamentos
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button asChild size="lg" className="shadow-md">
            <Link to="/exercicios">
              Exercícios de Reabilitação
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/condutas">
              Condutas por Lesão
            </Link>
          </Button>
        </div>
      </div>
    </section>
  </div>;
};
export default Home;