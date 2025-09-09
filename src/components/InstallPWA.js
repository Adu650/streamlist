import React from "react";

export default function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = React.useState(null);
  const [canInstall, setCanInstall] = React.useState(false);

  React.useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    // outcome: "accepted" | "dismissed"
    setDeferredPrompt(null);
    setCanInstall(false);
  };

  // Hide if already installed
  React.useEffect(() => {
    const onChange = () => {
      if (window.matchMedia("(display-mode: standalone)").matches) {
        setCanInstall(false);
      }
    };
    window.addEventListener("appinstalled", onChange);
    onChange();
    return () => window.removeEventListener("appinstalled", onChange);
  }, []);

  if (!canInstall) return null;

  return (
    <button className="btn" onClick={install} title="Install StreamList">
      ⤓ Install App
    </button>
  );
}
