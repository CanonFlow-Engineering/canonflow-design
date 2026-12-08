# Platform adaptation

Use the same token roles, outcome, source identity, and permission boundary on every client. Implement the controls, navigation, text scaling, and appearance setting in the app's existing platform toolkit. Give each client a recorded baseline revision and a small role map.

| Shared role | Android Material 3 | Apple platforms | Windows Fluent 2 |
| --- | --- | --- | --- |
| Canvas and surface | App background and Material `surface` | Named content colors with light and dark appearances, alongside system surfaces | `CanvasBrush` and `SurfaceBrush` in app theme dictionaries |
| Text and secondary text | `onSurface` and `onSurfaceVariant` | System label styles or named content colors at matching contrast | Content text brushes through `ThemeResource` |
| Action and action text | `primary` and `onPrimary` | App accent or tint with the control's native label treatment | Accent action and foreground theme brushes |
| Outline and focus | Material `outline` and platform focus indication | System focus or selection indication and accessible control state | Native focus visuals and theme-specific control outlines |
| Outcome status | App-owned semantic foreground and surface pair plus label | App-owned semantic colors plus a localized label | Theme brushes plus text and UI Automation output |

### Android and large-screen Android

Map the role pairs into light and dark `MaterialTheme` color schemes. Keep Material component states, navigation, and scalable text. Follow system appearance by default. If a product adopts wallpaper-based dynamic color, test the whole foreground and background pair and keep evidence labels readable. Use a list-and-detail layout on a wide device and one pane on a narrow device. Exercise font scaling, TalkBack, keyboard or switch navigation, and edge-to-edge content on supported Android versions. [Material 3 in Compose](https://developer.android.com/develop/ui/compose/designsystems/material3) · [Android adaptive layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive)

### iOS, iPadOS, and macOS

Use named color assets or semantic system colors with appearance variants. Use the platform's navigation and controls. Use semantic text styles and Dynamic Type with an appropriately scaled font on iOS and iPadOS. An iPad split view can keep the source alongside the case. A phone can open the same source in a detail screen. Exercise light and dark appearances, Increase Contrast, VoiceOver, and the relevant platform's text scaling. Use the reviewed font only where the app controls typography. [Apple color guidance](https://developer.apple.com/design/human-interface-guidelines/color) · [Apple typography guidance](https://developer.apple.com/design/human-interface-guidelines/typography)

### Windows and existing Avalonia clients

For WinUI, bind app resources with `ThemeResource` and use explicit `Light`, `Dark`, and `HighContrast` dictionaries. Use system colors in contrast themes. Retain Fluent controls, focus, keyboard behavior, and UI Automation semantics. For an existing Avalonia client such as GSTFlow, map roles into its theme dictionaries and use `RequestedThemeVariant` with `DynamicResource`. Test the app on the operating systems it supports. [Fluent 2](https://fluent2.microsoft.design/) · [Windows XAML theme resources](https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-theme-resources) · [Avalonia theme variants](https://docs.avaloniaui.net/docs/styling/theme-variants)

### Adoption check

1. Export the tokens from the selected `DESIGN.md` revision. Keep the shared semantic keys in the map and resolve platform-specific resources in the app.
2. Use Inter for app-rendered content and IBM Plex Mono for precise identifiers where they cover the locale. Use the platform's text scaling and font fallback. Convert the meaning of a type role to platform units such as Android `sp`, iOS text styles, or Windows effective pixels.
3. Run the same fixture on the target. The reviewer can find the current source, distinguish an unresolved condition, and compare the correction with its earlier revision. Exercise light and dark themes, the relevant high-contrast setting, and the target's accessibility APIs.
4. Record which device, operating system, and input method the check covered. Use an additional adapter when a product has a real job for a native or agent host.

The web reference is the first specimen. Native adapters can use the same roles and fixtures as they are implemented and tested.
