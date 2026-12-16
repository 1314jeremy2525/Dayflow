DAYFLOW ANDROID WIDGET STARTER

This is an initial Android widget shell for the DayFlow project.
It provides compact and large home-screen widgets and opens the existing
DayFlow website.

IMPORTANT LIMITATION:
This first build does not yet display live tasks or Google Calendar events.
The PWA's browser storage is separate from Android app storage. The next
development step is to add a secure shared data layer and calendar integration.

BUILD FROM GITHUB:
1. Upload the contents of this ZIP into the ROOT of the Dayflow repository.
2. Keep the existing website files. Do not delete index.html, app.js,
   manifest.webmanifest, sw.js, or icon.svg.
3. Commit the new files to the main branch.
4. In GitHub, open Actions.
5. Select "Build DayFlow Android APK".
6. Tap "Run workflow" if it has not started automatically.
7. When successful, open the workflow run and download the
   DayFlow-debug-APK artifact.
8. Extract the artifact ZIP on your Samsung phone and install app-debug.apk.

ADD WIDGETS:
1. Long-press an empty area on the Samsung home screen.
2. Tap Widgets.
3. Find DayFlow.
4. Add Compact DayFlow or Large DayFlow.
5. Resize the widget if desired.

The APK is a debug build for personal testing, not a Play Store release.
