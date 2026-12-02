package com.example.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

val CarbonBlack = Color(0xFF09090B)
val ObsidianSurface = Color(0xFF141418)
val WarmBronze = Color(0xFFC9A882)
val SoftWhite = Color(0xFFF4F4F5)
val MutedSlate = Color(0xFFA1A1AA)

private val BrainDarkColorScheme = darkColorScheme(
    primary = WarmBronze,
    onPrimary = CarbonBlack,
    secondary = SoftWhite,
    onSecondary = CarbonBlack,
    background = CarbonBlack,
    onBackground = SoftWhite,
    surface = ObsidianSurface,
    onSurface = SoftWhite,
    onSurfaceVariant = MutedSlate
)

private val BrainTypography = Typography(
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 20.sp,
        letterSpacing = 0.5.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelSmall = TextStyle(
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        letterSpacing = 1.sp
    )
)

private val BrainShapes = Shapes(
    small = RoundedCornerShape(8.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(24.dp)
)

@Composable
fun BrainAtlasTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = BrainDarkColorScheme,
        typography = BrainTypography,
        shapes = BrainShapes,
        content = content
    )
}
