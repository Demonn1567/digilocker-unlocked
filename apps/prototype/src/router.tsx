import { createBrowserRouter, Navigate } from "react-router";
import { MobileShell } from "@/components/shell/mobile-shell";
import { SplashScreen, WelcomeScreen, SignInScreen, OtpScreen, SetPinScreen, BiometricScreen, DiscoveryScreen } from "@/screens/onboarding";
import { HomeScreen } from "@/screens/home";
import { DocumentScreen } from "@/screens/document";
import { SearchScreen } from "@/screens/search";
import { GetScreen } from "@/screens/get";
import { AccessScreen } from "@/screens/access";
import { AcademicScreen } from "@/screens/academic";
import { NotificationsScreen, SettingsScreen, HelpScreen } from "@/screens/misc";
import { HubPage } from "@/pages/hub";
import { SystemPage } from "@/pages/system";
import { TryPage } from "@/pages/try";
import { TestSetup, TestResults } from "@/test/pages";
import { WireBoard, WireFlows, Sitemap, WireSingle, WozViewer, WozRemote } from "@/wire/pages";
import { DesktopShell, DesktopLocker, DesktopGet, DesktopAccess, DesktopAcademic, DesktopSettings } from "@/desktop/desktop";

function Placeholder() {
  return <div className="p-6 text-ink-2">Coming next</div>;
}

export const router = createBrowserRouter(
  [
    { path: "/", element: <HubPage /> },
    {
      path: "/m",
      element: <MobileShell />,
      children: [
        { index: true, element: <SplashScreen /> },
        { path: "welcome", element: <WelcomeScreen /> },
        { path: "signin", element: <SignInScreen /> },
        { path: "otp", element: <OtpScreen /> },
        { path: "pin", element: <SetPinScreen /> },
        { path: "biometric", element: <BiometricScreen /> },
        { path: "discovery", element: <DiscoveryScreen /> },
        { path: "home", element: <HomeScreen /> },
        { path: "doc/:id", element: <DocumentScreen /> },
        { path: "search", element: <SearchScreen /> },
        { path: "get", element: <GetScreen /> },
        { path: "access", element: <AccessScreen /> },
        { path: "academic", element: <AcademicScreen /> },
        { path: "notifications", element: <NotificationsScreen /> },
        { path: "settings", element: <SettingsScreen /> },
        { path: "help", element: <HelpScreen /> },
        { path: "*", element: <Placeholder /> },
      ],
    },
    {
      path: "/d",
      element: <DesktopShell />,
      children: [
        { index: true, element: <DesktopLocker /> },
        { path: "doc/:id", element: <DesktopLocker /> },
        { path: "get", element: <DesktopGet /> },
        { path: "access", element: <DesktopAccess /> },
        { path: "academic", element: <DesktopAcademic /> },
        { path: "settings", element: <DesktopSettings /> },
      ],
    },
    { path: "/wire", element: <Navigate to="/wire/draft-1" replace /> },
    { path: "/wire/draft-1", element: <WireBoard draft={1} /> },
    { path: "/wire/draft-2", element: <WireBoard draft={2} /> },
    { path: "/wire/flows/:draft", element: <WireFlows /> },
    { path: "/wire/sitemap", element: <Sitemap /> },
    { path: "/wire/screen/:draft/:id", element: <WireSingle /> },
    { path: "/wire/test", element: <WozViewer /> },
    { path: "/wire/remote", element: <WozRemote /> },
    { path: "/system", element: <SystemPage /> },
    { path: "/try", element: <TryPage /> },
    { path: "/test", element: <TestSetup /> },
    { path: "/test/results", element: <TestResults /> },
    { path: "*", element: <Navigate to="/" replace /> },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);
