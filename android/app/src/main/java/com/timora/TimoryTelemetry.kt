package com.timora

import android.os.Bundle
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.google.firebase.FirebaseApp
import com.google.firebase.analytics.FirebaseAnalytics
import com.google.firebase.crashlytics.FirebaseCrashlytics

class TimoryTelemetry(private val context: ReactApplicationContext) : ReactContextBaseJavaModule(context) {
  override fun getName() = "TimoryTelemetry"

  @ReactMethod
  fun screen(name: String) {
    if (FirebaseApp.getApps(context).isEmpty()) return
    val params = Bundle().apply { putString(FirebaseAnalytics.Param.SCREEN_NAME, name) }
    FirebaseAnalytics.getInstance(context).logEvent(FirebaseAnalytics.Event.SCREEN_VIEW, params)
  }

  @ReactMethod
  fun recordFailure(operation: String) {
    if (FirebaseApp.getApps(context).isNotEmpty()) {
      FirebaseCrashlytics.getInstance().recordException(IllegalStateException(operation))
    }
  }
}
