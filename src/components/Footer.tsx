import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-lg mb-1">Reabilita UEL</h3>
            <p className="text-sm opacity-90">
              Projeto acadêmico do curso de Fisioterapia
            </p>
            <p className="text-sm opacity-90">
              Universidade Estadual de Londrina
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <span className="opacity-90">Feito com</span>
            <Heart className="w-4 h-4 fill-current" />
            <span className="opacity-90">por estudantes de Fisioterapia</span>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-primary-foreground/20 text-center text-sm opacity-75">
          <p>© 2025 Reabilita UEL. Todos os direitos reservados.</p>
          <p className="mt-1">Conteúdo educacional para fins acadêmicos.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
