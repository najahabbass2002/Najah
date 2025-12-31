// ScrollToTop.js
// مكون للتمرير إلى أعلى الصفحة تلقائياً عند تغيير المسار
// يحسن تجربة المستخدم أثناء التنقل بين الصفحات

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
