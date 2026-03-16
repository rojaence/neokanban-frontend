import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { AuthFullRoutePaths } from '../constants/authRoutePaths';
import { RegisterForm } from '../components/forms/RegisterForm';

export const Register = () => {
  const { t } = useTranslation('auth');
  return (
    <section>
      <Card className="w-full max-w-xl md:w-xl mx-auto bg-slate-100 border-none">
        <CardHeader>
          <CardTitle className="text-center">
            <h2 className="text-3xl">{t('register.title')}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RegisterForm onSubmit={() => {}} />
        </CardContent>
        <CardFooter className="justify-center">
          <Link to={AuthFullRoutePaths.login}>{t('goToLogin')}</Link>
        </CardFooter>
      </Card>
    </section>
  );
};
