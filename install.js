/* =========================================================
   KULZZY RADIO NETWORK — PWA INSTALL CONTROLLER
   Main App | Celebrating Lives Everyday
   ========================================================= */

(function () {
    "use strict";

    const INSTALL_BUTTON_ID = "kulzzyInstallButton";
    const INSTALLED_KEY = "kulzzyRadioInstalled";

    let deferredInstallPrompt = null;

    /* Detect whether the app is already installed */
    function isAppInstalled() {
        return (
            window.matchMedia("(display-mode: standalone)").matches ||
            window.matchMedia("(display-mode: fullscreen)").matches ||
            window.navigator.standalone === true ||
            localStorage.getItem(INSTALLED_KEY) === "true"
        );
    }

    /* Get the installation button */
    function getInstallButton() {
        return document.getElementById(INSTALL_BUTTON_ID);
    }

    /* Hide install button after installation */
    function hideInstallButton() {
        const button = getInstallButton();

        if (button) {
            button.style.display = "none";
        }
    }

    /* Show install button when installation is available */
    function showInstallButton() {
        if (isAppInstalled()) {
            hideInstallButton();
            return;
        }

        const button = getInstallButton();

        if (button) {
            button.style.display = "block";
        }
    }

    /* Mark app as installed */
    function markAsInstalled() {
        localStorage.setItem(INSTALLED_KEY, "true");
        hideInstallButton();
    }

    /* Display installation instructions */
    function showManualInstallInstructions() {
        const isIOS =
            /iphone|ipad|ipod/i.test(navigator.userAgent) &&
            !window.MSStream;

        const isAndroid = /android/i.test(navigator.userAgent);

        if (isIOS) {
            alert(
                "INSTALL KULZZY RADIO\n\n" +
                "1. Open this page in Safari.\n" +
                "2. Tap the Share button.\n" +
                "3. Select 'Add to Home Screen'.\n" +
                "4. Tap 'Add'.\n\n" +
                "Kulzzy Radio will appear on your home screen."
            );
            return;
        }

        if (isAndroid) {
            alert(
                "INSTALL KULZZY RADIO\n\n" +
                "1. Open Kulzzy Radio in Chrome.\n" +
                "2. Tap the three dots at the top-right.\n" +
                "3. Select 'Install app' or 'Add to Home screen'.\n" +
                "4. Confirm the installation.\n\n" +
                "Enjoy Kulzzy Radio!"
            );
            return;
        }

        alert(
            "INSTALL KULZZY RADIO\n\n" +
            "Open this website in Chrome or Microsoft Edge.\n\n" +
            "Look for the Install icon in the browser address bar, " +
            "or open the browser menu and select 'Install app'."
        );
    }

    /* Main installation function */
    async function installKulzzyRadio() {
        if (isAppInstalled()) {
            markAsInstalled();
            return;
        }

        if (deferredInstallPrompt) {
            deferredInstallPrompt.prompt();

            try {
                const result = await deferredInstallPrompt.userChoice;

                if (result && result.outcome === "accepted") {
                    console.log("Kulzzy Radio installation accepted.");
                } else {
                    console.log("Kulzzy Radio installation dismissed.");
                }
            } catch (error) {
                console.error("Installation prompt error:", error);
            }

            deferredInstallPrompt = null;
            return;
        }

        showManualInstallInstructions();
    }

    /* Make installation function available globally */
    window.kulzzyInstallApp = installKulzzyRadio;

    /* Capture the browser's native installation prompt */
    window.addEventListener("beforeinstallprompt", function (event) {
        event.preventDefault();

        deferredInstallPrompt = event;

        console.log("Kulzzy Radio installation is available.");

        showInstallButton();
    });

    /* Detect successful installation */
    window.addEventListener("appinstalled", function () {
        console.log("Kulzzy Radio successfully installed.");

        markAsInstalled();

        deferredInstallPrompt = null;
    });

    /* Connect the installation button */
    function connectInstallButton() {
        const button = getInstallButton();

        if (!button) {
            return;
        }

        if (isAppInstalled()) {
            hideInstallButton();
            return;
        }

        button.addEventListener("click", installKulzzyRadio);

        showInstallButton();
    }

    /* Detect standalone mode changes */
    function monitorDisplayMode() {
        const standaloneQuery = window.matchMedia(
            "(display-mode: standalone)"
        );

        function updateInstallVisibility() {
            if (isAppInstalled()) {
                hideInstallButton();
            }
        }

        if (standaloneQuery.addEventListener) {
            standaloneQuery.addEventListener(
                "change",
                updateInstallVisibility
            );
        } else if (standaloneQuery.addListener) {
            standaloneQuery.addListener(updateInstallVisibility);
        }
    }

    /* Initialize installation controller */
    function initializeKulzzyInstall() {
        connectInstallButton();
        monitorDisplayMode();

        if (isAppInstalled()) {
            hideInstallButton();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeKulzzyInstall
        );
    } else {
        initializeKulzzyInstall();
    }

})();
