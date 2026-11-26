import { createBrowserRouter, Navigate } from "react-router";
import { MobileShell } from "@/components/shell/mobile-shell";
import { HomeScreen } from "@/screens/home";
import { HubPage } from "@/pages/hub";
import { deferred } from "@/lazy";

function screen(loader: () => Promise<Record<string, unknown>>, name: string) {
  return deferred(function load() {
    return loader().then(function pick(m) {
      return { default: m[name] as React.ComponentType<object> };
    });
  });
}
function onboarding() {
  return import("@/screens/onboarding");
}
function misc() {
  return import("@/screens/misc");
}
const SplashScreen = screen(onboarding, "SplashScreen");
const WelcomeScreen = screen(onboarding, "WelcomeScreen");
const SignInScreen = screen(onboarding, "SignInScreen");
const OtpScreen = screen(onboarding, "OtpScreen");
const SetPinScreen = screen(onboarding, "SetPinScreen");
const BiometricScreen = screen(onboarding, "BiometricScreen");
const DiscoveryScreen = screen(onboarding, "DiscoveryScreen");
const DocumentScreen = screen(function load() {
  return import("@/screens/document");
}, "DocumentScreen");
const SearchScreen = screen(function load() {
  return import("@/screens/search");
}, "SearchScreen");
const GetScreen = screen(function load() {
  return import("@/screens/get");
}, "GetScreen");
const AccessScreen = screen(function load() {
  return import("@/screens/access");
}, "AccessScreen");
const AcademicScreen = screen(function load() {
  return import("@/screens/academic");
}, "AcademicScreen");
const NotificationsScreen = screen(misc, "NotificationsScreen");
const SettingsScreen = screen(misc, "SettingsScreen");
const HelpScreen = screen(misc, "HelpScreen");

const ShareViewer = screen(function load() {
  return import("@/pages/viewer");
}, "ShareViewer");
const DocVerifier = screen(function load() {
  return import("@/pages/viewer");
}, "DocVerifier");

const LivePage = screen(function load() {
  return import("@/pages/live");
}, "LivePage");

const SystemPage = deferred(function load() {
  return import("@/pages/system").then(function pick(m) {
    return { default: m.SystemPage as React.ComponentType<object> };
  });
});
const TryPage = deferred(function load() {
  return import("@/pages/try").then(function pick(m) {
    return { default: m.TryPage as React.ComponentType<object> };
  });
});
const TestSetup = deferred(function load() {
  return import("@/test/pages").then(function pick(m) {
    return { default: m.TestSetup as React.ComponentType<object> };
  });
});
const TestResults = deferred(function load() {
  return import("@/test/pages").then(function pick(m) {
    return { default: m.TestResults as React.ComponentType<object> };
  });
});
function wire<K extends "WireBoard" | "WireFlows" | "Sitemap" | "WireSingle" | "WozViewer" | "WozRemote">(name: K) {
  return deferred(function load() {
    return import("@/wire/pages").then(function pick(m) {
      return { default: m[name] as unknown as React.ComponentType<{ draft?: 1 | 2 }> };
    });
  });
}
const WireBoard = wire("WireBoard") as (props: { draft: 1 | 2 }) => React.ReactNode;
const WireFlows = wire("WireFlows");
const Sitemap = wire("Sitemap");
const WireSingle = wire("WireSingle");
const WozViewer = wire("WozViewer");
const WozRemote = wire("WozRemote");
function desk<K extends "DesktopShell" | "DesktopLocker" | "DesktopGet" | "DesktopAccess" | "DesktopAcademic" | "DesktopSettings">(name: K) {
  return deferred(function load() {
    return import("@/desktop/desktop").then(function pick(m) {
      return { default: m[name] as unknown as React.ComponentType<object> };
    });
  });
}
const DesktopShell = desk("DesktopShell");
const DesktopLocker = desk("DesktopLocker");
const DesktopGet = desk("DesktopGet");
const DesktopAccess = desk("DesktopAccess");
const DesktopAcademic = desk("DesktopAcademic");
const DesktopSettings = desk("DesktopSettings");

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
        { path: "*", element: <Navigate to="/m/home" replace /> },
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
    { path: "/s/:code", element: <ShareViewer /> },
    { path: "/live", element: <LivePage /> },
    { path: "/v/:profile/:id", element: <DocVerifier /> },
    { path: "/system", element: <SystemPage /> },
    { path: "/try", element: <TryPage /> },
    { path: "/test", element: <TestSetup /> },
    { path: "/test/results", element: <TestResults /> },
    { path: "*", element: <Navigate to="/" replace /> },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" },
);
