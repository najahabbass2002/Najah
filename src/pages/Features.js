// Features.js
// مكون عرض الميزات - يعرض المزايا والخدمات التي يقدمها الموقع
// يحتوي على بطاقات تفاعلية مع أيقونات ووصف لكل ميزة

import { Shield, Heart, Users, Sparkles } from "lucide-react";
import '../styles/Features.css';

export function Features() {
  const features = [
    {
      icon: Shield,
      title: "الصمود",
      description: "نقف صامدين أمام التحديات، ونبني مستقبلاً أقوى بالثبات على قيمنا ومبادئنا الراسخة",
      iconColor: "blue"
    },
    {
      icon: Heart,
      title: "العطاء",
      description: "نعطي بسخاء من وقتنا وجهدنا ومواردنا، لأن الحياة الحقيقية تكمن في البذل والتضحية",
      iconColor: "rose"
    },
    {
      icon: Users,
      title: "التضامن",
      description: "معاً نحقق المستحيل، يداً بيد نبني مجتمعاً متماسكاً قائماً على التعاون والمحبة",
      iconColor: "emerald"
    },
    {
      icon: Sparkles,
      title: "الأمل",
      description: "نحمل الأمل في قلوبنا، ونشعل شموع التفاؤل في طريق من نلتقي بهم على دربنا",
      iconColor: "amber"
    }
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        <div className="features-header">
          <h2 className="features-title">
            قيمنا الأساسية
          </h2>
          <p className="features-subtitle">
            نبني مستقبلاً أفضل من خلال التمسك بالقيم النبيلة والعمل الدؤوب
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="features-card">
                <div className={`features-icon-wrapper ${feature.iconColor}`}>
                  <Icon className={`features-icon ${feature.iconColor}`} />
                </div>
                <h3 className="features-card-title">
                  {feature.title}
                </h3>
                <p className="features-card-description">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
