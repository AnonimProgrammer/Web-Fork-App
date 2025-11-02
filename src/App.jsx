import NavigationBar from "./components/navigation_bar.jsx";
import MainPage from "./pages/main_page.jsx";
import EditorGithubStats from "./components/editor_github_stats.jsx";
import EditorDescriptionPage from "./pages/editor_description_page.jsx";
import CommunityPage from "./pages/community_page.jsx";
import SubscriptionPricingPage from "./pages/subscription_pricing_page.jsx";

function App() {

  return (
    <div className="min-h-screen bg-black">
      <NavigationBar />
      <MainPage />
      <EditorGithubStats />
      <EditorDescriptionPage />
      <CommunityPage />
      <SubscriptionPricingPage /> 
    </div>
  )
}

export default App
