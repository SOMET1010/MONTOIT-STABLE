import { lazy, type ReactNode } from 'react';
import { RouteObject } from 'react-router-dom';
import Layout from '@/app/layout/Layout';
import ErrorBoundary from '@/shared/ui/ErrorBoundary';
import ProtectedRoute from '@/shared/ui/ProtectedRoute';

const Home = lazy(() => import('@/features/property/pages/HomePage'));
const NotFound = lazy(() => import('@/features/property/pages/NotFoundPage'));
const Auth = lazy(() => import('@/features/auth/pages/AuthPage'));
const ModernAuth = lazy(() => import('@/features/auth/pages/ModernAuthPage'));
const AuthCallback = lazy(() => import('@/features/auth/pages/CallbackPage'));
const ForgotPassword = lazy(() => import('@/features/auth/pages/ForgotPasswordPage'));
const ResetPassword = lazy(() => import('@/features/auth/pages/ResetPasswordPage'));
const VerifyOTP = lazy(() => import('@/features/auth/pages/VerifyOTPPage'));
const ProfileSelection = lazy(() => import('@/features/auth/pages/ProfileSelectionPage'));
const Profile = lazy(() => import('@/features/auth/pages/ProfilePage'));

const SearchProperties = lazy(() => import('@/features/tenant/pages/SearchPropertiesPage'));
const PropertyDetail = lazy(() => import('@/features/tenant/pages/PropertyDetailPage'));
const Favorites = lazy(() => import('@/features/tenant/pages/FavoritesPage'));
const SavedSearches = lazy(() => import('@/features/tenant/pages/SavedSearchesPage'));
const Recommendations = lazy(() => import('@/features/tenant/pages/RecommendationsPage'));

const ApplicationForm = lazy(() => import('@/features/tenant/pages/ApplicationFormPage'));
const ApplicationDetail = lazy(() => import('@/features/tenant/pages/ApplicationDetailPage'));
const ScheduleVisit = lazy(() => import('@/features/tenant/pages/ScheduleVisitPage'));
const MyVisits = lazy(() => import('@/features/tenant/pages/MyVisitsPage'));

const Messages = lazy(() => import('@/features/messaging/pages/MessagesPage'));
const NewMessage = lazy(() => import('@/features/messaging/pages/NewMessagePage'));

const CreateContract = lazy(() => import('@/features/owner/pages/CreateContractPage'));
const MyContracts = lazy(() => import('@/features/tenant/pages/MyContractsPage'));
const ContractDetail = lazy(() => import('@/features/tenant/pages/ContractDetailPage'));
const ContractDetailEnhanced = lazy(() => import('@/features/tenant/pages/ContractDetailEnhancedPage'));
const SignLease = lazy(() => import('@/features/tenant/pages/SignLeasePage'));
const ContractsList = lazy(() => import('@/features/owner/pages/ContractsListPage'));

const MakePayment = lazy(() => import('@/features/tenant/pages/MakePaymentPage'));
const PaymentHistory = lazy(() => import('@/features/tenant/pages/PaymentHistoryPage'));

const VerificationRequest = lazy(() => import('@/features/verification/pages/RequestPage'));
const IdentityVerification = lazy(() => import('@/features/auth/pages/IdentityVerificationPage'));
const VerificationSettings = lazy(() => import('@/features/verification/pages/SettingsPage'));
const MyCertificates = lazy(() => import('@/features/verification/pages/MyCertificatesPage'));

const RequestCEV = lazy(() => import('@/features/verification/pages/RequestCEVPage'));
const CEVRequestDetail = lazy(() => import('@/features/verification/pages/CEVRequestDetailPage'));

const TenantDashboard = lazy(() => import('@/features/tenant/pages/DashboardPage'));
const TenantCalendar = lazy(() => import('@/features/tenant/pages/CalendarPage'));
const TenantScore = lazy(() => import('@/features/tenant/pages/ScorePage'));
const TenantMaintenance = lazy(() => import('@/features/tenant/pages/MaintenancePage'));

const OwnerDashboard = lazy(() => import('@/features/tenant/pages/DashboardPage'));
const AddProperty = lazy(() => import('@/features/owner/pages/AddPropertyPage'));
const PropertyStats = lazy(() => import('@/features/property/pages/PropertyStatsPage'));
const OwnerMaintenance = lazy(() => import('@/features/tenant/pages/MaintenancePage'));

const AgencyDashboard = lazy(() => import('@/features/tenant/pages/DashboardPage'));
const AgencyRegistration = lazy(() => import('@/features/agency/pages/RegistrationPage'));
const AgencyTeam = lazy(() => import('@/features/agency/pages/TeamPage'));
const AgencyProperties = lazy(() => import('@/features/agency/pages/PropertiesPage'));
const AgencyCommissions = lazy(() => import('@/features/agency/pages/CommissionsPage'));

const MaintenanceRequest = lazy(() => import('@/features/tenant/pages/MaintenanceRequestPage'));

const AdminDashboard = lazy(() => import('@/features/tenant/pages/DashboardPage'));
const AdminUsers = lazy(() => import('@/features/admin/pages/UsersPage'));
const AdminUserRoles = lazy(() => import('@/features/admin/pages/UserRolesPage'));
const AdminApiKeys = lazy(() => import('@/features/admin/pages/ApiKeysPage'));
const AdminServiceProviders = lazy(() => import('@/features/admin/pages/ServiceProvidersPage'));
const AdminServiceMonitoring = lazy(() => import('@/features/admin/pages/ServiceMonitoringPage'));
const AdminServiceConfiguration = lazy(() => import('@/features/admin/pages/ServiceConfigurationPage'));
const AdminTestDataGenerator = lazy(() => import('@/features/admin/pages/TestDataGeneratorPage'));
const AdminQuickDemo = lazy(() => import('@/features/admin/pages/QuickDemoPage'));
const AdminCEVManagement = lazy(() => import('@/features/admin/pages/CEVManagementPage'));
const AdminTrustAgents = lazy(() => import('@/features/admin/pages/TrustAgentsPage'));

const TrustAgentDashboard = lazy(() => import('@/features/tenant/pages/DashboardPage'));
const TrustAgentModeration = lazy(() => import('@/features/trust-agent/pages/ModerationPage'));
const TrustAgentMediation = lazy(() => import('@/features/trust-agent/pages/MediationPage'));
const TrustAgentAnalytics = lazy(() => import('@/features/trust-agent/pages/AnalyticsPage'));

const NotificationPreferences = lazy(() => import('@/features/messaging/pages/NotificationPreferencesPage'));
const MyDisputes = lazy(() => import('@/features/dispute/pages/MyDisputesPage'));
const CreateDispute = lazy(() => import('@/features/dispute/pages/CreateDisputePage'));
const DisputeDetail = lazy(() => import('@/features/dispute/pages/DisputeDetailPage'));

const AboutPage = lazy(() => import('@/features/auth/pages/AboutPage'));
const TermsOfServicePage = lazy(() => import('@/features/auth/pages/TermsOfServicePage'));
const PrivacyPolicyPage = lazy(() => import('@/features/auth/pages/PrivacyPolicyPage'));

interface RoleProtectedRouteProps {
  children: ReactNode;
  // Rôles prévus pour la route : pas encore appliqués par ProtectedRoute (comportement inchangé).
  allowedRoles: string[];
}

function RoleProtectedRoute({ children }: RoleProtectedRouteProps) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorBoundary>{null}</ErrorBoundary>,
    children: [
      { index: true, element: <Home /> },
      { path: 'connexion', element: <Auth /> },
      { path: 'inscription', element: <Auth /> },
      { path: 'auth', element: <ModernAuth /> },
      { path: 'auth/callback', element: <AuthCallback /> },
      { path: 'mot-de-passe-oublie', element: <ForgotPassword /> },
      { path: 'reinitialiser-mot-de-passe', element: <ResetPassword /> },
      { path: 'verification-otp', element: <VerifyOTP /> },
      { path: 'a-propos', element: <AboutPage /> },
      { path: 'conditions-utilisation', element: <TermsOfServicePage /> },
      { path: 'politique-confidentialite', element: <PrivacyPolicyPage /> },
      { path: 'mentions-legales', element: <TermsOfServicePage /> },
      {
        path: 'choix-profil',
        element: (
          <ProtectedRoute>
            <ProfileSelection />
          </ProtectedRoute>
        ),
      },
      {
        path: 'profil',
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      { path: 'recherche', element: <SearchProperties /> },
      { path: 'propriete/:id', element: <PropertyDetail /> },
      { path: 'properties/:id', element: <PropertyDetail /> },
      { path: 'proprietes/:id', element: <PropertyDetail /> },
      {
        path: 'favoris',
        element: (
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        ),
      },
      {
        path: 'recherches-sauvegardees',
        element: (
          <ProtectedRoute>
            <SavedSearches />
          </ProtectedRoute>
        ),
      },
      {
        path: 'recommandations',
        element: (
          <ProtectedRoute>
            <Recommendations />
          </ProtectedRoute>
        ),
      },
      {
        path: 'candidature/:id',
        element: (
          <ProtectedRoute>
            <ApplicationForm />
          </ProtectedRoute>
        ),
      },
      {
        path: 'visiter/:id',
        element: (
          <ProtectedRoute>
            <ScheduleVisit />
          </ProtectedRoute>
        ),
      },
      {
        path: 'mes-visites',
        element: (
          <ProtectedRoute>
            <MyVisits />
          </ProtectedRoute>
        ),
      },
      {
        path: 'messages',
        element: (
          <ProtectedRoute>
            <Messages />
          </ProtectedRoute>
        ),
      },
      {
        path: 'messages/nouveau',
        element: (
          <ProtectedRoute>
            <NewMessage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'visites/planifier/:propertyId',
        element: (
          <ProtectedRoute>
            <ScheduleVisit />
          </ProtectedRoute>
        ),
      },
      {
        path: 'postuler/:propertyId',
        element: (
          <ProtectedRoute>
            <ApplicationForm />
          </ProtectedRoute>
        ),
      },
      {
        path: 'creer-contrat/:propertyId',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire', 'agence']}>
            <CreateContract />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'mes-contrats',
        element: (
          <ProtectedRoute>
            <MyContracts />
          </ProtectedRoute>
        ),
      },
      {
        path: 'tous-les-contrats',
        element: (
          <ProtectedRoute>
            <ContractsList />
          </ProtectedRoute>
        ),
      },
      {
        path: 'contrat/:id',
        element: (
          <ProtectedRoute>
            <ContractDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: 'bail/:id/details',
        element: (
          <ProtectedRoute>
            <ContractDetailEnhanced />
          </ProtectedRoute>
        ),
      },
      {
        path: 'signer-bail/:id',
        element: (
          <ProtectedRoute>
            <SignLease />
          </ProtectedRoute>
        ),
      },
      {
        path: 'bail/signer/:id',
        element: (
          <ProtectedRoute>
            <SignLease />
          </ProtectedRoute>
        ),
      },
      {
        path: 'effectuer-paiement',
        element: (
          <ProtectedRoute>
            <MakePayment />
          </ProtectedRoute>
        ),
      },
      {
        path: 'mes-paiements',
        element: (
          <ProtectedRoute>
            <PaymentHistory />
          </ProtectedRoute>
        ),
      },
      {
        path: 'verification',
        element: (
          <ProtectedRoute>
            <VerificationRequest />
          </ProtectedRoute>
        ),
      },
      {
        path: 'certification-ansut',
        element: (
          <ProtectedRoute>
            <IdentityVerification />
          </ProtectedRoute>
        ),
      },
      {
        path: 'ansut-verification',
        element: (
          <ProtectedRoute>
            <IdentityVerification />
          </ProtectedRoute>
        ),
      },
      {
        path: 'verification/parametres',
        element: (
          <ProtectedRoute>
            <VerificationSettings />
          </ProtectedRoute>
        ),
      },
      {
        path: 'mes-certificats',
        element: (
          <ProtectedRoute>
            <MyCertificates />
          </ProtectedRoute>
        ),
      },
      {
        path: 'request-cev',
        element: (
          <ProtectedRoute>
            <RequestCEV />
          </ProtectedRoute>
        ),
      },
      {
        path: 'cev-request/:id',
        element: (
          <ProtectedRoute>
            <CEVRequestDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: 'dashboard/locataire',
        element: (
          <RoleProtectedRoute allowedRoles={['locataire']}>
            <TenantDashboard />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'dashboard/locataire/calendrier',
        element: (
          <RoleProtectedRoute allowedRoles={['locataire']}>
            <TenantCalendar />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'score-locataire',
        element: (
          <RoleProtectedRoute allowedRoles={['locataire']}>
            <TenantScore />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'maintenance/locataire',
        element: (
          <RoleProtectedRoute allowedRoles={['locataire']}>
            <TenantMaintenance />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'dashboard/proprietaire',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire']}>
            <OwnerDashboard />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'dashboard/ajouter-propriete',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire', 'agence']}>
            <AddProperty />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'add-property',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire', 'agence']}>
            <AddProperty />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'dashboard/propriete/:id/stats',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire', 'agence']}>
            <PropertyStats />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'maintenance/proprietaire',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire']}>
            <OwnerMaintenance />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'dashboard/candidature/:id',
        element: (
          <RoleProtectedRoute allowedRoles={['proprietaire', 'agence']}>
            <ApplicationDetail />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'agence/tableau-de-bord',
        element: (
          <RoleProtectedRoute allowedRoles={['agence']}>
            <AgencyDashboard />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'agence/inscription',
        element: (
          <ProtectedRoute>
            <AgencyRegistration />
          </ProtectedRoute>
        ),
      },
      {
        path: 'agence/equipe',
        element: (
          <RoleProtectedRoute allowedRoles={['agence']}>
            <AgencyTeam />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'agence/proprietes',
        element: (
          <RoleProtectedRoute allowedRoles={['agence']}>
            <AgencyProperties />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'agence/commissions',
        element: (
          <RoleProtectedRoute allowedRoles={['agence']}>
            <AgencyCommissions />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'maintenance/nouvelle',
        element: (
          <ProtectedRoute>
            <MaintenanceRequest />
          </ProtectedRoute>
        ),
      },
      {
        path: 'admin/tableau-de-bord',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/utilisateurs',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminUsers />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/gestion-roles',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminUserRoles />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/api-keys',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminApiKeys />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/service-providers',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminServiceProviders />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/service-monitoring',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminServiceMonitoring />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/service-configuration',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminServiceConfiguration />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/test-data-generator',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminTestDataGenerator />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/demo-rapide',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminQuickDemo />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/cev-management',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminCEVManagement />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/cev/:id',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminCEVManagement />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'admin/trust-agents',
        element: (
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminTrustAgents />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'trust-agent/dashboard',
        element: (
          <RoleProtectedRoute allowedRoles={['trust_agent']}>
            <TrustAgentDashboard />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'trust-agent/moderation',
        element: (
          <RoleProtectedRoute allowedRoles={['trust_agent']}>
            <TrustAgentModeration />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'trust-agent/mediation',
        element: (
          <RoleProtectedRoute allowedRoles={['trust_agent']}>
            <TrustAgentMediation />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'trust-agent/analytics',
        element: (
          <RoleProtectedRoute allowedRoles={['trust_agent']}>
            <TrustAgentAnalytics />
          </RoleProtectedRoute>
        ),
      },
      {
        path: 'notifications/preferences',
        element: (
          <ProtectedRoute>
            <NotificationPreferences />
          </ProtectedRoute>
        ),
      },
      {
        path: 'mes-litiges',
        element: (
          <ProtectedRoute>
            <MyDisputes />
          </ProtectedRoute>
        ),
      },
      {
        path: 'creer-litige',
        element: (
          <ProtectedRoute>
            <CreateDispute />
          </ProtectedRoute>
        ),
      },
      {
        path: 'litige/:id',
        element: (
          <ProtectedRoute>
            <DisputeDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: '*',
        element: (
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page non trouvée</h2>
              <p className="text-gray-600 mb-8">La page que vous recherchez n'existe pas.</p>
              <a
                href="/"
                className="inline-block px-6 py-3 bg-terracotta-500 text-white rounded-lg hover:bg-terracotta-600 transition-colors"
              >
                Retour à l'accueil
              </a>
            </div>
          </div>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
];
