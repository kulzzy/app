/* =========================================================
   KULZZY RADIO NETWORK — PWA INSTALL CONTROLLER
   Main App | Celebrating Lives Everyday
   ========================================================= */

(function () {
    "use strict";

    const BUTTON_ID = "kulzzyInstallButton";
    let installPrompt = null;

    function getButton() {
        return document.getElementById(BUTTON_ID);
    }

    function isInstalledApp() {
        return (
            window.matchMedia("(display-mode: standalone)").matches ||
            window.matchMedia("(display-mode: fullscreen)").matches ||
            window.navigator.standalone === true
        );
    }

    function hideButton() {
        const btn = getButton();

        if (btn) {
            btn.hidden = true;
            btn.style.display = "none";
        }
    }

    function showButton() {
        const btn = getButton();

        if (!btn || isInstalledApp() || !installPrompt) {
            hideButton();
            return;
        }

        btn.hidden = false;
        btn.style.display = "inline-flex";
    }

    async function installKulzzyRadio() {
        if (isInstalledApp()) {
            hideButton();
            return;
        }

        if (!installPrompt) {
            hideButton();
            return;
        }

        const promptEvent = installPrompt;

        installPrompt = null;
        hideButton();

        try {
            await promptEvent.prompt();

            const result = await promptEvent.userChoice;

            if (result && result.outcome === "accepted") {
                console.log("Kulzzy Radio installation accepted.");
            } else {
                console.log("Kulzzy Radio installation dismissed.");
            }

        } catch (error) {
            console.error("Kulzzy installation error:", error);
        }
    }

    window.kulzzyInstallApp = installKulzzyRadio;

    function initialize() {
        // CRITICAL: Hide immediately on every page load.
        hideButton();

        const btn = getButton();

        if (btn) {
            btn.addEventListener("click", installKulzzyRadio);
        }
    }

    // Only show INSTALL APP when the browser confirms
    // that this user can install the application.
    window.addEventListener("beforeinstallprompt", function (event) {
        event.preventDefault();

        if (isInstalledApp()) {
            hideButton();
            return;
        }

        installPrompt = event;
        showButton();
    });

    // Hide immediately after successful installation.
    window.addEventListener("appinstalled", function () {
        installPrompt = null;
        hideButton();

        console.log("Kulzzy Radio successfully installed.");
    });

    // Watch for the app entering installed display mode.
    const standalone = window.matchMedia(
        "(display-mode: standalone)"
    );

    if (standalone.addEventListener) {
        standalone.addEventListener("change", function () {
            if (isInstalledApp()) {
                hideButton();
            }
        });
    } else if (standalone.addListener) {
        standalone.addListener(function () {
            if (isInstalledApp()) {
                hideButton();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );
    } else {
        initialize();
    }

})();
