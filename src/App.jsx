import { NavbarProvider } from "./context/Navbar/navbarContext";
import { ProfileProvider } from "./context/Profile/profileContext";
import { AuthProvider } from "./context/Authentication/authContext";
import { SettingsProvider } from "./context/Settings/SettingsContext";
import AppContent from "./AppContent";
import { AdminStoriesProvider } from "./context/Admin/AdminStoriesContext";
import { AdminOverviewProvider } from "./context/Admin/AdminOverviewContext";

function App() {
  return (
    <AuthProvider>
      <NavbarProvider>
        <AdminStoriesProvider>
          <AdminOverviewProvider>
            <ProfileProvider>
              <SettingsProvider>
                <AppContent />
              </SettingsProvider>
            </ProfileProvider>
          </AdminOverviewProvider>
        </AdminStoriesProvider>
      </NavbarProvider>
    </AuthProvider>
  );
}
export default App;
