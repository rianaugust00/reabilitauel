import { NavLink } from "react-router-dom";
import { Home, Bone, Activity, Wrench, FileText, Dumbbell, Mail } from "lucide-react";
import logo from "@/assets/logouel.jpg";

const Navigation = () => {
  const navItems = [
    { to: "/", label: "Início", icon: Home },
    { to: "/atq", label: "ATQ", icon: Bone },
    { to: "/amputacao", label: "Amputação", icon: Activity },
    { to: "/fixadores-externos", label: "Fixadores Externos", icon: Wrench },
    { to: "/condutas", label: "Conduta por Lesão", icon: FileText },
    { to: "/exercicios", label: "Exercícios", icon: Dumbbell },
    { to: "/contato", label: "Contato", icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-3">
            <img src={logo} alt="Reabilita UEL" className="h-12 w-auto" />
            <span className="font-semibold text-lg hidden md:inline">Reabilita UEL</span>
          </NavLink>
          
          <div className="flex items-center gap-1 md:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden lg:inline text-sm font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
