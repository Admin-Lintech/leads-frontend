import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../stores";
import { AuthRoutes } from "../../router/authRoutes";

interface EmailVerificationGuardProps {
  children: React.ReactNode;
}

export default function EmailVerificationGuard({ children }: EmailVerificationGuardProps) {
  const { user, isAuthenticated, emailVerificationRequired } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && emailVerificationRequired && !user?.email_verified_at) {
      navigate(AuthRoutes.EMAIL_VERIFICATION);
    }
  }, [isAuthenticated, emailVerificationRequired, user, navigate]);

  // Se não está autenticado ou precisa verificar email, não renderiza children
  if (!isAuthenticated || (emailVerificationRequired && !user?.email_verified_at)) {
    return null;
  }

  return <>{children}</>;
}
