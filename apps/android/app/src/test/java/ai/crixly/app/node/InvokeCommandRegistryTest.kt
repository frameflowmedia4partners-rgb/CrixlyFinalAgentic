package org.crixly.app.node

import org.crixly.app.protocol.CrixlyCalendarCommand
import org.crixly.app.protocol.CrixlyCameraCommand
import org.crixly.app.protocol.CrixlyCallLogCommand
import org.crixly.app.protocol.CrixlyCapability
import org.crixly.app.protocol.CrixlyContactsCommand
import org.crixly.app.protocol.CrixlyDeviceCommand
import org.crixly.app.protocol.CrixlyLocationCommand
import org.crixly.app.protocol.CrixlyMotionCommand
import org.crixly.app.protocol.CrixlyNotificationsCommand
import org.crixly.app.protocol.CrixlyPhotosCommand
import org.crixly.app.protocol.CrixlySmsCommand
import org.crixly.app.protocol.CrixlySystemCommand
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class InvokeCommandRegistryTest {
  private val coreCapabilities =
    setOf(
      CrixlyCapability.Canvas.rawValue,
      CrixlyCapability.Device.rawValue,
      CrixlyCapability.Notifications.rawValue,
      CrixlyCapability.System.rawValue,
      CrixlyCapability.Photos.rawValue,
      CrixlyCapability.Contacts.rawValue,
      CrixlyCapability.Calendar.rawValue,
    )

  private val optionalCapabilities =
    setOf(
      CrixlyCapability.Camera.rawValue,
      CrixlyCapability.Location.rawValue,
      CrixlyCapability.Sms.rawValue,
      CrixlyCapability.CallLog.rawValue,
      CrixlyCapability.VoiceWake.rawValue,
      CrixlyCapability.Motion.rawValue,
    )

  private val coreCommands =
    setOf(
      CrixlyDeviceCommand.Status.rawValue,
      CrixlyDeviceCommand.Info.rawValue,
      CrixlyDeviceCommand.Permissions.rawValue,
      CrixlyDeviceCommand.Health.rawValue,
      CrixlyNotificationsCommand.List.rawValue,
      CrixlyNotificationsCommand.Actions.rawValue,
      CrixlySystemCommand.Notify.rawValue,
      CrixlyPhotosCommand.Latest.rawValue,
      CrixlyContactsCommand.Search.rawValue,
      CrixlyContactsCommand.Add.rawValue,
      CrixlyCalendarCommand.Events.rawValue,
      CrixlyCalendarCommand.Add.rawValue,
    )

  private val optionalCommands =
    setOf(
      CrixlyCameraCommand.Snap.rawValue,
      CrixlyCameraCommand.Clip.rawValue,
      CrixlyCameraCommand.List.rawValue,
      CrixlyLocationCommand.Get.rawValue,
      CrixlyMotionCommand.Activity.rawValue,
      CrixlyMotionCommand.Pedometer.rawValue,
      CrixlySmsCommand.Send.rawValue,
      CrixlySmsCommand.Search.rawValue,
      CrixlyCallLogCommand.Search.rawValue,
    )

  private val debugCommands = setOf("debug.logs", "debug.ed25519")

  @Test
  fun advertisedCapabilities_respectsFeatureAvailability() {
    val capabilities = InvokeCommandRegistry.advertisedCapabilities(defaultFlags())

    assertContainsAll(capabilities, coreCapabilities)
    assertMissingAll(capabilities, optionalCapabilities)
  }

  @Test
  fun advertisedCapabilities_includesFeatureCapabilitiesWhenEnabled() {
    val capabilities =
      InvokeCommandRegistry.advertisedCapabilities(
        defaultFlags(
          cameraEnabled = true,
          locationEnabled = true,
          sendSmsAvailable = true,
          readSmsAvailable = true,
          callLogAvailable = true,
          voiceWakeEnabled = true,
          motionActivityAvailable = true,
          motionPedometerAvailable = true,
        ),
      )

    assertContainsAll(capabilities, coreCapabilities + optionalCapabilities)
  }

  @Test
  fun advertisedCommands_respectsFeatureAvailability() {
    val commands = InvokeCommandRegistry.advertisedCommands(defaultFlags())

    assertContainsAll(commands, coreCommands)
    assertMissingAll(commands, optionalCommands + debugCommands)
  }

  @Test
  fun advertisedCommands_includesFeatureCommandsWhenEnabled() {
    val commands =
      InvokeCommandRegistry.advertisedCommands(
        defaultFlags(
          cameraEnabled = true,
          locationEnabled = true,
          sendSmsAvailable = true,
          readSmsAvailable = true,
          callLogAvailable = true,
          motionActivityAvailable = true,
          motionPedometerAvailable = true,
          debugBuild = true,
        ),
      )

    assertContainsAll(commands, coreCommands + optionalCommands + debugCommands)
  }

  @Test
  fun advertisedCommands_onlyIncludesSupportedMotionCommands() {
    val commands =
      InvokeCommandRegistry.advertisedCommands(
        NodeRuntimeFlags(
          cameraEnabled = false,
          locationEnabled = false,
          sendSmsAvailable = false,
          readSmsAvailable = false,
          callLogAvailable = false,
          voiceWakeEnabled = false,
          motionActivityAvailable = true,
          motionPedometerAvailable = false,
          debugBuild = false,
        ),
      )

    assertTrue(commands.contains(CrixlyMotionCommand.Activity.rawValue))
    assertFalse(commands.contains(CrixlyMotionCommand.Pedometer.rawValue))
  }

  @Test
  fun advertisedCommands_splitsSmsSendAndSearchAvailability() {
    val readOnlyCommands =
      InvokeCommandRegistry.advertisedCommands(
        defaultFlags(readSmsAvailable = true),
      )
    val sendOnlyCommands =
      InvokeCommandRegistry.advertisedCommands(
        defaultFlags(sendSmsAvailable = true),
      )

    assertTrue(readOnlyCommands.contains(CrixlySmsCommand.Search.rawValue))
    assertFalse(readOnlyCommands.contains(CrixlySmsCommand.Send.rawValue))
    assertTrue(sendOnlyCommands.contains(CrixlySmsCommand.Send.rawValue))
    assertFalse(sendOnlyCommands.contains(CrixlySmsCommand.Search.rawValue))
  }

  @Test
  fun advertisedCapabilities_includeSmsWhenEitherSmsPathIsAvailable() {
    val readOnlyCapabilities =
      InvokeCommandRegistry.advertisedCapabilities(
        defaultFlags(readSmsAvailable = true),
      )
    val sendOnlyCapabilities =
      InvokeCommandRegistry.advertisedCapabilities(
        defaultFlags(sendSmsAvailable = true),
      )

    assertTrue(readOnlyCapabilities.contains(CrixlyCapability.Sms.rawValue))
    assertTrue(sendOnlyCapabilities.contains(CrixlyCapability.Sms.rawValue))
  }

  @Test
  fun advertisedCommands_excludesCallLogWhenUnavailable() {
    val commands = InvokeCommandRegistry.advertisedCommands(defaultFlags(callLogAvailable = false))

    assertFalse(commands.contains(CrixlyCallLogCommand.Search.rawValue))
  }

  @Test
  fun advertisedCapabilities_excludesCallLogWhenUnavailable() {
    val capabilities = InvokeCommandRegistry.advertisedCapabilities(defaultFlags(callLogAvailable = false))

    assertFalse(capabilities.contains(CrixlyCapability.CallLog.rawValue))
  }

  private fun defaultFlags(
    cameraEnabled: Boolean = false,
    locationEnabled: Boolean = false,
    sendSmsAvailable: Boolean = false,
    readSmsAvailable: Boolean = false,
    callLogAvailable: Boolean = false,
    voiceWakeEnabled: Boolean = false,
    motionActivityAvailable: Boolean = false,
    motionPedometerAvailable: Boolean = false,
    debugBuild: Boolean = false,
  ): NodeRuntimeFlags =
    NodeRuntimeFlags(
      cameraEnabled = cameraEnabled,
      locationEnabled = locationEnabled,
      sendSmsAvailable = sendSmsAvailable,
      readSmsAvailable = readSmsAvailable,
      callLogAvailable = callLogAvailable,
      voiceWakeEnabled = voiceWakeEnabled,
      motionActivityAvailable = motionActivityAvailable,
      motionPedometerAvailable = motionPedometerAvailable,
      debugBuild = debugBuild,
    )

  private fun assertContainsAll(actual: List<String>, expected: Set<String>) {
    expected.forEach { value -> assertTrue(actual.contains(value)) }
  }

  private fun assertMissingAll(actual: List<String>, forbidden: Set<String>) {
    forbidden.forEach { value -> assertFalse(actual.contains(value)) }
  }
}
