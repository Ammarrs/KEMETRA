
import { NavbarProvider } from "./context/Navbar/navbarContext";
import { ProfileProvider } from "./context/Profile/profileContext";
import { AuthProvider } from "./context/Authentication/authContext";
import { SettingsProvider } from "./context/Settings/SettingsContext";
import AppContent from './AppContent';
import { StoryProvider } from './context/story/StoryContext';


function App() {
  return (
    <AuthProvider>
      <NavbarProvider>
        <ProfileProvider>
          <SettingsProvider>
            <StoryProvider>
              <AppContent />
            </StoryProvider>
          </SettingsProvider>
        </ProfileProvider>
      </NavbarProvider>
    </AuthProvider>
  );
}
export default App;
