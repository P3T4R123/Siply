<div align="center">
  <img src="web-admin/icons/siply-192.png" width="100" alt="Siply app icon">
  <h1>Siply</h1>
  <p><strong>A point-of-sale and operations app for cafés and bars.</strong></p>
  <p>Take orders, track stock, manage staff and monitor sales from Android and the web.</p>
  <p>
    <a href="https://github.com/P3T4R123/Siply/releases/latest"><img alt="Download Android APK" src="https://img.shields.io/badge/Android-Download%20APK-176b4d?style=for-the-badge&logo=android&logoColor=white"></a>
    <a href="https://p3t4r123.github.io/Siply/"><img alt="Open web app" src="https://img.shields.io/badge/Web-Open%20Siply-19201c?style=for-the-badge&logo=googlechrome&logoColor=white"></a>
  </p>
  <p>
    <img alt="Kotlin" src="https://img.shields.io/badge/Kotlin-Jetpack%20Compose-7F52FF?logo=kotlin&logoColor=white">
    <img alt="Android 8+" src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?logo=android&logoColor=white">
    <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%26%20Firestore-FFCA28?logo=firebase&logoColor=black">
    <img alt="Version" src="https://img.shields.io/badge/Version-1.9-176b4d">
  </p>
</div>

## Overview

Siply brings day-to-day hospitality operations into a single system. The native Android app supports administrators and waiters, while the responsive web app lets the owner manage the café from a desktop browser and staff take orders from mobile devices.

The interface is currently in Croatian (HR), with prices in EUR.

## Features

| Point of sale | Management |
| --- | --- |
| Product catalogue with categories, images and search | Sales dashboard and analytics by waiter, product, category and hour |
| Cart, quantities and receipt recording | Receipt history, filters and CSV exports |
| Orders sent to the bar preparation board | Inventory tracking and stock intake |
| House-account and music receipt notes | Staff management and role-based permissions |
| Mobile waiter mode | Catalogue import/export and JSON backups |

### Connected workflow

1. An administrator configures the café and its catalogue in the Android app.
2. The administrator generates an admin access code or waiter QR invitation.
3. Waiters join using the invitation and their name, then record orders.
4. The owner tracks orders, receipts, and stock via the web admin or Android app.

Siply uses Room for native local persistence and Firebase Authentication / Cloud Firestore for connected workflows. Recorded sales are operational records; this README does not claim certified fiscalization or integration with a payment processor.

## Screenshots

The gallery is generated from the actual responsive web interface using fictional café and sales records. No production data or live Firebase account is used.

<!-- SCREENSHOT_GALLERY -->

### Sales analytics

![Siply sales dashboard](docs/screenshots/dashboard.jpg)

### Point of sale

![Siply point of sale](docs/screenshots/pos.jpg)

### Order preparation and inventory

<table><tr><td><img src="docs/screenshots/orders.jpg" alt="Live order preparation board"></td><td><img src="docs/screenshots/catalog.jpg" alt="Product catalogue and stock"></td></tr></table>

### Mobile waiter web app

<img src="docs/screenshots/waiter-mobile.jpg" alt="Mobile waiter POS" width="340">

<!-- END_SCREENSHOT_GALLERY -->

## Get started

### Android

- Download the [latest signed APK](https://github.com/P3T4R123/Siply/releases/latest/download/app-release.apk).
- Install on Android 8.0 (API 26) or newer. Android may ask you to allow installation from the source you use.
- Launch Siply and follow the café setup or waiter invitation flow.

### Web

Open [Siply Web](https://p3t4r123.github.io/Siply/).

For administrator access, generate a web admin code in Android Settings and paste it into the web app. Waiters can scan a waiter QR invitation, enter their name and connect. See the [web admin guide](web-admin/README.md).

## Architecture

```text
Siply/
├── app/                 Native Kotlin / Jetpack Compose application
│   ├── src/main/        Android UI, data, local database and cloud sync
│   └── schemas/         Room database schema history
├── web-admin/           Responsive HTML, CSS and JavaScript PWA
├── firestore.rules      Cloud Firestore security rules
├── gradle/              Gradle wrapper
└── .github/workflows/   Android APK builds and web deployment
```

| Layer | Technology |
| --- | --- |
| Android UI | Kotlin · Jetpack Compose · Material 3 |
| Local persistence | Android Room |
| Cloud | Firebase Authentication · Cloud Firestore |
| Web | HTML · CSS · JavaScript · PWA · QR codes |
| Automation | GitHub Actions · GitHub Pages |

## Build from source

Requirements: JDK 17, Android SDK 34 and a Firebase project configured for the application ID `com.playground.siply`.

```bash
git clone https://github.com/P3T4R123/Siply.git
cd Siply
# Place your Firebase configuration in app/google-services.json
./gradlew assembleDebug
```

On Windows use `gradlew.bat assembleDebug`. Output: `app/build/outputs/apk/debug/app-debug.apk`.

For connected features, configure Firebase Authentication and deploy `firestore.rules` to your own Firebase project. Never commit your release signing key or passwords.

The existing [Android build workflow](.github/workflows/android-apk.yml) uses `GOOGLE_SERVICES_JSON` and the four signing secrets `SIPLY_KEYSTORE_BASE64`, `SIPLY_KEYSTORE_PASSWORD`, `SIPLY_KEY_ALIAS` and `SIPLY_KEY_PASSWORD`. It publishes the signed APK to GitHub Releases.

## Project

Developed by [Petar Martinović](https://github.com/P3T4R123).
