package ai.crixly.app.ui

import androidx.compose.runtime.Composable
import ai.crixly.app.MainViewModel
import ai.crixly.app.ui.chat.ChatSheetContent

@Composable
fun ChatSheet(viewModel: MainViewModel) {
  ChatSheetContent(viewModel = viewModel)
}
