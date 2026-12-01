# Griffith's Kasi Foods

An Android ordering app and companion web storefront for Griffith's Kasi Foods. The kota menu and prices are in South African rand, and orders are prepared as WhatsApp messages to **083 368 2258**.

## Run the Android app

1. Open this folder in Android Studio and allow Gradle sync to finish.
2. Select the `app` run configuration and launch it on an Android phone or emulator.
3. Add kotas to the bag, review the subtotal, and choose **Order on WhatsApp** to open a prefilled order chat.

The app does not require an API key. WhatsApp must be installed or available through the device to send an order. Orders are not placed until the customer sends the message.

## Build a debug APK

From the project root on Windows, run:

```powershell
.\gradlew.bat assembleDebug
```

The APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

## Update the menu and contact information

Edit the product list, phone number, and order message in `app/src/main/java/com/example/tvmovieapp/MainActivity.kt`. Update the same menu and WhatsApp number in the web storefront's `app.js`.

## Web storefront

Open `index.html` in a modern web browser. It includes the kota menu, searchable product cards, a shopping bag, and WhatsApp ordering. The social media icons are display-only until Griffith's profile links are provided.
