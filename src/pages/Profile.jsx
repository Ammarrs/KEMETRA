import ProfileSidebar from "../components/profile/ProfileSidebar";
import AccountDetails from "../components/profile/AccountDetails";
import SavedPlaces from "../components/profile/SavedPlaces";
import SavedStories from "../components/profile/SavedStories";
import RecentlyExplored from "../components/profile/RecentlyExplored";
import FieldGuides from "../components/profile/FieldGuides";
import ListeningHistory from "../components/profile/ListeningHistory";

export default function Profile() {
  return (
    <main className="min-h-screen bg-[#FAF7F0] px-4 py-10 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#493722] sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 text-[#806D55]">
            Manage your account and explore your saved experiences.
          </p>
        </div>

        {/* Profile Layout */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">

          {/* Left Sidebar */}
          <ProfileSidebar />

          {/* Right Content */}
          <div className="flex min-w-0 flex-1 flex-col gap-8">

            {/* Account Details */}
            <div id="account-details" className="scroll-mt-24">
              <AccountDetails />
            </div>

            {/* Saved Places */}
            <div id="saved-places" className="scroll-mt-24">
              <SavedPlaces />
            </div>

            {/* Saved Stories */}
            <div id="saved-stories" className="scroll-mt-24">
              <SavedStories />
            </div>

            {/* Recently Explored */}
            <div id="recently-explored" className="scroll-mt-24">
              <RecentlyExplored />
            </div>

            {/* Field Guides */}
            <div id="field-guides" className="scroll-mt-24">
              <FieldGuides />
            </div>

            {/* Listening History */}
            <div id="listening-history" className="scroll-mt-24">
              <ListeningHistory />
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}