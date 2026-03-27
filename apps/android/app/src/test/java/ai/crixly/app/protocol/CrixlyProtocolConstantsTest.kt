package org.crixly.app.protocol

import org.junit.Assert.assertEquals
import org.junit.Test

class CrixlyProtocolConstantsTest {
  @Test
  fun canvasCommandsUseStableStrings() {
    assertEquals("canvas.present", CrixlyCanvasCommand.Present.rawValue)
    assertEquals("canvas.hide", CrixlyCanvasCommand.Hide.rawValue)
    assertEquals("canvas.navigate", CrixlyCanvasCommand.Navigate.rawValue)
    assertEquals("canvas.eval", CrixlyCanvasCommand.Eval.rawValue)
    assertEquals("canvas.snapshot", CrixlyCanvasCommand.Snapshot.rawValue)
  }

  @Test
  fun a2uiCommandsUseStableStrings() {
    assertEquals("canvas.a2ui.push", CrixlyCanvasA2UICommand.Push.rawValue)
    assertEquals("canvas.a2ui.pushJSONL", CrixlyCanvasA2UICommand.PushJSONL.rawValue)
    assertEquals("canvas.a2ui.reset", CrixlyCanvasA2UICommand.Reset.rawValue)
  }

  @Test
  fun capabilitiesUseStableStrings() {
    assertEquals("canvas", CrixlyCapability.Canvas.rawValue)
    assertEquals("camera", CrixlyCapability.Camera.rawValue)
    assertEquals("voiceWake", CrixlyCapability.VoiceWake.rawValue)
    assertEquals("location", CrixlyCapability.Location.rawValue)
    assertEquals("sms", CrixlyCapability.Sms.rawValue)
    assertEquals("device", CrixlyCapability.Device.rawValue)
    assertEquals("notifications", CrixlyCapability.Notifications.rawValue)
    assertEquals("system", CrixlyCapability.System.rawValue)
    assertEquals("photos", CrixlyCapability.Photos.rawValue)
    assertEquals("contacts", CrixlyCapability.Contacts.rawValue)
    assertEquals("calendar", CrixlyCapability.Calendar.rawValue)
    assertEquals("motion", CrixlyCapability.Motion.rawValue)
    assertEquals("callLog", CrixlyCapability.CallLog.rawValue)
  }

  @Test
  fun cameraCommandsUseStableStrings() {
    assertEquals("camera.list", CrixlyCameraCommand.List.rawValue)
    assertEquals("camera.snap", CrixlyCameraCommand.Snap.rawValue)
    assertEquals("camera.clip", CrixlyCameraCommand.Clip.rawValue)
  }

  @Test
  fun notificationsCommandsUseStableStrings() {
    assertEquals("notifications.list", CrixlyNotificationsCommand.List.rawValue)
    assertEquals("notifications.actions", CrixlyNotificationsCommand.Actions.rawValue)
  }

  @Test
  fun deviceCommandsUseStableStrings() {
    assertEquals("device.status", CrixlyDeviceCommand.Status.rawValue)
    assertEquals("device.info", CrixlyDeviceCommand.Info.rawValue)
    assertEquals("device.permissions", CrixlyDeviceCommand.Permissions.rawValue)
    assertEquals("device.health", CrixlyDeviceCommand.Health.rawValue)
  }

  @Test
  fun systemCommandsUseStableStrings() {
    assertEquals("system.notify", CrixlySystemCommand.Notify.rawValue)
  }

  @Test
  fun photosCommandsUseStableStrings() {
    assertEquals("photos.latest", CrixlyPhotosCommand.Latest.rawValue)
  }

  @Test
  fun contactsCommandsUseStableStrings() {
    assertEquals("contacts.search", CrixlyContactsCommand.Search.rawValue)
    assertEquals("contacts.add", CrixlyContactsCommand.Add.rawValue)
  }

  @Test
  fun calendarCommandsUseStableStrings() {
    assertEquals("calendar.events", CrixlyCalendarCommand.Events.rawValue)
    assertEquals("calendar.add", CrixlyCalendarCommand.Add.rawValue)
  }

  @Test
  fun motionCommandsUseStableStrings() {
    assertEquals("motion.activity", CrixlyMotionCommand.Activity.rawValue)
    assertEquals("motion.pedometer", CrixlyMotionCommand.Pedometer.rawValue)
  }

  @Test
  fun callLogCommandsUseStableStrings() {
    assertEquals("callLog.search", CrixlyCallLogCommand.Search.rawValue)
  }

  @Test
  fun smsCommandsUseStableStrings() {
    assertEquals("sms.search", CrixlySmsCommand.Search.rawValue)
  }
}
