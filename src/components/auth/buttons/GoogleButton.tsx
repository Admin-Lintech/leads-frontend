import { Button, CircularProgress } from "@mui/material";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import { useAppDispatch } from "@/stores";
import { setUser } from "@/stores/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import CompleteProfileModal from "../CompleteProfileModal";
import { showToast, ToastSeverity } from "@/stores/toast";

declare global {
  interface Window {
    google: any; // se não colocar aqui da erro type
  }
  const google: any;
}


interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
}

interface ProfileData {
  accountType: 'individual' | 'company';
  document: string;
  companyName?: string;
}

export default function GoogleButton() {
  const [loading, setLoading] = useState(false);
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);
  const [googleUserData, setGoogleUserData] = useState<GoogleUser | null>(null);
  const [googleAccessToken, setGoogleAccessToken] = useState<string>('');
  const [profileError, setProfileError] = useState<string>('');
  const [profileLoading, setProfileLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    
    try {
      await loadGoogleScript();
      
      const client = google.accounts.oauth2.initTokenClient({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        scope: 'email profile', // o que pegar de dados
        callback: async (response: any) => {
          if (response.error) {
            console.error('Google OAuth error:', response.error);
            
            dispatch(showToast({
              message: 'Erro ao autenticar com o Google',
              severity: ToastSeverity.Error,
            }));
            
            setLoading(false);
            return;
          }

          try {
            // informações do usuario usando o token
            const userInfo = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
              headers: {
                Authorization: `Bearer ${response.access_token}`,
              },
            });

            const googleUser: GoogleUser = await userInfo.json();
            
            // Verificar se o usuário já existe
            const checkUserResponse = await fetch(`${import.meta.env.VITE_API_URL}/auth/google/check`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
              },
              body: JSON.stringify({
                email: googleUser.email,
              }),
            });

            const checkResult = await checkUserResponse.json();

            if (checkResult.exists && checkResult.hasDocument) {
              // usuario existe e tem documento - fazer login
              await completeGoogleAuth(googleUser, response.access_token);
            } else {
              // usuario novo ou sem documento - mostrar modal
              setGoogleUserData(googleUser);
              setGoogleAccessToken(response.access_token);
              setShowCompleteProfile(true);
            }
          } catch (error) {
            console.error('Erro ao processar login:', error);
            
            dispatch(showToast({
              message: 'Erro ao processar login',
              severity: ToastSeverity.Error,
            }));
          
          } finally {
            setLoading(false);
          }
        },
      });

      client.requestAccessToken();
    } catch (error) {
      console.error('Erro ao carregar Google API:', error);
      setLoading(false);
    }
  };

  const completeGoogleAuth = async (googleUser: GoogleUser, accessToken: string, profileData?: ProfileData) => {
    try {
      const requestBody: any = {
        google_id: googleUser.id,
        email: googleUser.email,
        name: googleUser.name,
        avatar: googleUser.picture,
        access_token: accessToken,
      };

      if (profileData) {
        requestBody.document = profileData.document;
        requestBody.account_type = profileData.accountType;
        if (profileData.companyName) {
          requestBody.company_name = profileData.companyName;
        }
      }

      const backendResponse = await fetch(`${import.meta.env.VITE_API_URL}/auth/google/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!backendResponse.ok) {
        const errorData = await backendResponse.json();
        throw new Error(errorData.message || 'Erro ao autenticar com o servidor');
      }

      const authData = await backendResponse.json();

      localStorage.setItem('token', authData.access_token);
      dispatch(setUser(authData.user));

      navigate(DashboardRoutes.DASHBOARD_HOME);
    } catch (error: any) {
      throw new Error(error.message || 'Erro ao processar autenticação');
    }
  };

  const handleCompleteProfile = async (profileData: ProfileData) => {
    if (!googleUserData || !googleAccessToken) return;

    setProfileLoading(true);
    setProfileError('');

    try {
      await completeGoogleAuth(googleUserData, googleAccessToken, profileData);
      setShowCompleteProfile(false);
    } catch (error: any) {
      setProfileError(error.message);
    } finally {
      setProfileLoading(false);
    }
  };

  const loadGoogleScript = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (typeof google !== 'undefined') {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google script'));
      document.body.appendChild(script);
    });
  };

  return (
    <>
      <Button
        onClick={handleGoogleLogin}
        disabled={loading}
        variant="outlined"
        startIcon={loading ? <CircularProgress size={20} /> : <FcGoogle size={"1.5rem"} />}
        sx={{
          py: 1.2,
          px: 4,
          borderRadius: "12px",
          textTransform: "none",
          fontSize: "1.2rem",
          color: "primary.main",
          borderColor: "grey.300",
          backgroundColor: "white",
          fontWeight: "bold",
        }}
        fullWidth
      >
        {loading ? 'Entrando...' : 'Entrar com Google'}
      </Button>

      <CompleteProfileModal
        open={showCompleteProfile}
        onComplete={handleCompleteProfile}
        loading={profileLoading}
        error={profileError}
      />
    </>
  );
}