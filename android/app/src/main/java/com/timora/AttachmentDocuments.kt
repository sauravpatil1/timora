package com.timora

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.provider.OpenableColumns
import com.facebook.react.ReactPackage
import com.facebook.react.bridge.*
import com.facebook.react.uimanager.ViewManager

class AttachmentPackage : ReactPackage {
  override fun createNativeModules(context: ReactApplicationContext): List<NativeModule> = listOf(AttachmentDocuments(context), TimoryTelemetry(context))
  override fun createViewManagers(context: ReactApplicationContext): List<ViewManager<*, *>> = emptyList()
}

class AttachmentDocuments(private val context: ReactApplicationContext) : ReactContextBaseJavaModule(context) {
  private var pending: Promise? = null
  private val requestCode = 4317
  override fun getName() = "AttachmentDocuments"

  init {
    context.addActivityEventListener(object : BaseActivityEventListener() {
      override fun onActivityResult(activity: Activity, code: Int, result: Int, data: Intent?) {
        if (code != requestCode) return
        val promise = pending ?: return
        pending = null
        val items = Arguments.createArray()
        try {
          if (result == Activity.RESULT_OK && data != null) {
            val clip = data.clipData
            val uris = if (clip == null) listOfNotNull(data.data) else (0 until clip.itemCount).map { clip.getItemAt(it).uri }
            for (uri in uris.distinct()) {
              val resolver = context.contentResolver
              resolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
              val name = resolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
                if (it.moveToFirst()) it.getString(0) else null
              }
              items.pushMap(Arguments.createMap().apply {
                putString("uri", uri.toString())
                putString("name", name ?: "Document")
                putString("kind", "document")
              })
            }
          }
          promise.resolve(items)
        } catch (error: Exception) { promise.reject("PICK_FAILED", error) }
      }
    })
  }

  @ReactMethod fun pick(promise: Promise) {
    val activity = context.currentActivity
    if (activity == null || pending != null) { promise.reject("BUSY", "Picker unavailable"); return }
    val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
      addCategory(Intent.CATEGORY_OPENABLE)
      type = "*/*"
      putExtra(Intent.EXTRA_MIME_TYPES, arrayOf("application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"))
      putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
      addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
    }
    pending = promise
    try { activity.startActivityForResult(intent, requestCode) }
    catch (error: Exception) { pending = null; promise.reject("PICK_FAILED", error) }
  }

  @ReactMethod fun preview(path: String, bookmark: String?, promise: Promise) {
    try {
      val uri = Uri.parse(path)
      require(uri.scheme == "content")
      val activity = requireNotNull(context.currentActivity)
      activity.startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(uri, context.contentResolver.getType(uri)).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION))
      promise.resolve(null)
    } catch (error: Exception) { promise.reject("OPEN_FAILED", error) }
  }
}
