import UIKit
import FirebaseCore

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    if Bundle.main.url(forResource: "GoogleService-Info", withExtension: "plist") != nil {
      FirebaseApp.configure()
    }
    return true
  }
}
